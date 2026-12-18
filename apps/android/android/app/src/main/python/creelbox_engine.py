"""Creelbox Android native Python engine (Chaquopy + yt-dlp).

Provides probe, progressive/audio download with throttled progress callbacks,
cooperative cancellation, and runtime pure-Python yt-dlp overlay support.
"""

from __future__ import annotations

import json
import mimetypes
import os
import sys
import threading
import time
from typing import Any, Callable

_cancelled_lock = threading.Lock()
_cancelled_jobs: set[str] = set()
_overlay_applied = False


class _JobCancelled(Exception):
    """Raised inside yt-dlp hooks when the user cancels or pauses a job."""


def _ensure_overlay(overlay_dir: str | None) -> bool:
    global _overlay_applied
    if overlay_dir and os.path.isdir(overlay_dir):
        if overlay_dir not in sys.path:
            sys.path.insert(0, overlay_dir)
        _overlay_applied = True
        return True
    return _overlay_applied


def _is_cancelled(job_id: str) -> bool:
    with _cancelled_lock:
        return job_id in _cancelled_jobs


def cancel_job(job_id: str) -> None:
    with _cancelled_lock:
        _cancelled_jobs.add(job_id)


def clear_cancelled(job_id: str) -> None:
    with _cancelled_lock:
        _cancelled_jobs.discard(job_id)


def engine_info(overlay_dir: str | None = None) -> str:
    overlay_active = _ensure_overlay(overlay_dir)
    import yt_dlp
    import yt_dlp.version

    return json.dumps(
        {
            "ok": True,
            "ytDlpVersion": getattr(yt_dlp.version, "__version__", "unknown"),
            "pythonVersion": f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}",
            "overlayActive": overlay_active,
        }
    )


def _best_thumbnail(info: dict[str, Any]) -> str:
    thumb = info.get("thumbnail")
    if isinstance(thumb, str) and thumb:
        return thumb
    thumbs = info.get("thumbnails")
    if isinstance(thumbs, list) and thumbs:
        for item in reversed(thumbs):
            if isinstance(item, dict) and isinstance(item.get("url"), str) and item["url"]:
                return item["url"]
    return ""


def _map_subtitles(raw_map: Any) -> dict[str, list[dict[str, str]]]:
    if not isinstance(raw_map, dict):
        return {}
    out: dict[str, list[dict[str, str]]] = {}
    for lang, tracks in raw_map.items():
        if not isinstance(lang, str) or not isinstance(tracks, list):
            continue
        mapped: list[dict[str, str]] = []
        for tr in tracks:
            if not isinstance(tr, dict):
                continue
            ext = tr.get("ext")
            if isinstance(ext, str) and ext:
                entry: dict[str, str] = {"ext": ext}
                if isinstance(tr.get("name"), str) and tr["name"]:
                    entry["name"] = tr["name"]
                mapped.append(entry)
        if mapped:
            out[lang] = mapped
    return out


def _map_formats(raw_formats: Any) -> list[dict[str, Any]]:
    if not isinstance(raw_formats, list):
        return []
    out: list[dict[str, Any]] = []
    for fmt in raw_formats:
        if not isinstance(fmt, dict):
            continue
        fmt_id = fmt.get("format_id")
        if not isinstance(fmt_id, str) or not fmt_id:
            continue
        ext = str(fmt.get("ext") or "mp4")
        vcodec = str(fmt.get("vcodec") or "none")
        acodec = str(fmt.get("acodec") or "none")
        height = fmt.get("height")
        width = fmt.get("width")
        fps = fmt.get("fps")
        tbr = fmt.get("tbr")
        abr = fmt.get("abr")
        filesize = fmt.get("filesize") or fmt.get("filesize_approx")

        has_video = vcodec != "none"
        has_audio = acodec != "none"
        if not has_video and not has_audio:
            continue

        quality_parts: list[str] = []
        if isinstance(height, (int, float)) and height > 0:
            quality_parts.append(f"{int(height)}p")
            if isinstance(fps, (int, float)) and fps > 30:
                quality_parts.append(f"{int(round(fps))}fps")
        elif has_audio:
            quality_parts.append(f"{int(round(abr))}kbps" if isinstance(abr, (int, float)) and abr > 0 else "Audio")
        else:
            quality_parts.append(str(fmt.get("format_note") or fmt_id))

        out.append(
            {
                "formatId": fmt_id,
                "ext": ext,
                "quality": " ".join(quality_parts),
                "height": int(height) if isinstance(height, (int, float)) else None,
                "width": int(width) if isinstance(width, (int, float)) else None,
                "fps": float(fps) if isinstance(fps, (int, float)) else None,
                "vcodec": vcodec,
                "acodec": acodec,
                "hasVideo": has_video,
                "hasAudio": has_audio,
                "filesize": int(filesize) if isinstance(filesize, (int, float)) and filesize > 0 else None,
                "tbr": float(tbr) if isinstance(tbr, (int, float)) else None,
                "abr": float(abr) if isinstance(abr, (int, float)) else None,
                "formatNote": str(fmt.get("format_note") or ""),
            }
        )
    return out


def _js_runtime_opts(qjs_path: str | None) -> dict[str, Any]:
    opts: dict[str, Any] = {"remote_components": ["ejs:github"]}
    if qjs_path and os.path.isfile(qjs_path):
        opts["js_runtimes"] = {"quickjs": {"path": qjs_path}}
    return opts


def probe(
    url: str,
    overlay_dir: str | None = None,
    playlist_mode: str = "auto",
    job_id: str = "",
    qjs_path: str | None = None,
) -> str:
    _ensure_overlay(overlay_dir)
    if job_id:
        clear_cancelled(job_id)

    import yt_dlp

    ydl_opts: dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
        "socket_timeout": 25,
        "retries": 2,
        "noplaylist": playlist_mode == "video",
        "extract_flat": "in_playlist" if playlist_mode != "video" else False,
        **_js_runtime_opts(qjs_path),
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            if job_id and _is_cancelled(job_id):
                return json.dumps({"ok": False, "code": "cancelled", "message": "Probe cancelled"})
            if not isinstance(info, dict):
                return json.dumps({"ok": False, "code": "parse", "message": "No metadata returned for this link."})

            extractor = str(info.get("extractor") or "generic")
            extractor_key = str(info.get("extractor_key") or extractor)
            webpage_url = str(info.get("webpage_url") or url)

            entries = info.get("entries")
            if info.get("_type") in ("playlist", "multi_video") and isinstance(entries, list):
                mapped_entries: list[dict[str, Any]] = []
                for idx, entry in enumerate(entries[:100]):
                    if not isinstance(entry, dict):
                        continue
                    e_url = entry.get("webpage_url") or entry.get("url") or ""
                    e_id = str(entry.get("id") or f"entry-{idx + 1}")
                    if isinstance(e_url, str) and e_url and not e_url.startswith("http") and "youtube" in extractor.lower():
                        e_url = f"https://www.youtube.com/watch?v={e_id}"
                    mapped_entries.append(
                        {
                            "id": e_id,
                            "url": str(e_url or url),
                            "title": str(entry.get("title") or f"Untitled #{idx + 1}"),
                            "thumbnail": _best_thumbnail(entry),
                            "duration": int(entry["duration"]) if isinstance(entry.get("duration"), (int, float)) else None,
                            "playlistIndex": idx + 1,
                            "videoId": str(entry.get("id")) if entry.get("id") else None,
                            "uploader": str(entry.get("uploader") or entry.get("channel") or "") or None,
                        }
                    )
                return json.dumps(
                    {
                        "ok": True,
                        "kind": "playlist",
                        "extractor": extractor,
                        "extractorKey": extractor_key,
                        "webpageUrl": webpage_url,
                        "isMultiVideo": info.get("_type") == "multi_video",
                        "playlistId": str(info.get("id") or "playlist"),
                        "playlistTitle": str(info.get("title") or "Playlist"),
                        "entries": mapped_entries,
                    }
                )

            formats = _map_formats(info.get("formats"))
            has_any_video = any(f["hasVideo"] for f in formats)
            chapters_raw = info.get("chapters")
            chapters = []
            if isinstance(chapters_raw, list):
                for ch in chapters_raw:
                    if isinstance(ch, dict) and isinstance(ch.get("title"), str):
                        chapters.append(
                            {
                                "title": ch["title"],
                                "startSeconds": int(ch.get("start_time") or 0),
                                "endSeconds": int(ch.get("end_time") or 0),
                            }
                        )

            return json.dumps(
                {
                    "ok": True,
                    "kind": "video",
                    "extractor": extractor,
                    "extractorKey": extractor_key,
                    "webpageUrl": webpage_url,
                    "isAudioOnlySource": not has_any_video and len(formats) > 0,
                    "videoId": str(info.get("id")) if info.get("id") else None,
                    "title": str(info.get("title") or "Untitled video"),
                    "thumbnail": _best_thumbnail(info),
                    "duration": int(info["duration"]) if isinstance(info.get("duration"), (int, float)) else None,
                    "uploader": str(info.get("uploader") or info.get("channel") or info.get("creator") or "") or None,
                    "uploadDate": str(info.get("upload_date") or "") or None,
                    "isLive": bool(info.get("is_live")),
                    "hasDrm": bool(info.get("has_drm")),
                    "formats": formats,
                    "subtitles": _map_subtitles(info.get("subtitles")),
                    "automaticCaptions": _map_subtitles(info.get("automatic_captions")),
                    "chapters": chapters,
                }
            )
    except _JobCancelled:
        return json.dumps({"ok": False, "code": "cancelled", "message": "Probe cancelled"})
    except Exception as exc:
        return json.dumps({"ok": False, "code": "ytdlp", "message": str(exc)})


def download(
    job_id: str,
    url: str,
    out_dir: str,
    format_selector: str = "",
    audio_only: bool = False,
    overlay_dir: str | None = None,
    progress_cb: Callable[[str], None] | None = None,
    qjs_path: str | None = None,
) -> str:
    _ensure_overlay(overlay_dir)
    clear_cancelled(job_id)
    os.makedirs(out_dir, exist_ok=True)

    import yt_dlp

    last_emit = 0.0
    final_path: dict[str, str] = {"path": ""}

    def emit(payload: dict[str, Any], force: bool = False) -> None:
        nonlocal last_emit
        if progress_cb is None:
            return
        now = time.monotonic()
        if not force and (now - last_emit) < 0.25:
            return
        last_emit = now
        try:
            progress_cb(json.dumps(payload))
        except Exception:
            pass

    def progress_hook(d: dict[str, Any]) -> None:
        if _is_cancelled(job_id):
            raise _JobCancelled()
        status = d.get("status")
        if status == "downloading":
            downloaded = float(d.get("downloaded_bytes") or 0)
            total = float(d.get("total_bytes") or d.get("total_bytes_estimate") or 0)
            pct = (downloaded / total * 100.0) if total > 0 else 0.0
            speed = float(d.get("speed") or 0)
            eta = d.get("eta")
            emit(
                {
                    "jobId": job_id,
                    "status": "downloading",
                    "percent": round(min(99.5, max(0.0, pct)), 1),
                    "speedBps": int(speed),
                    "etaSeconds": int(eta) if isinstance(eta, (int, float)) else None,
                    "downloadedBytes": int(downloaded),
                    "totalBytes": int(total) if total > 0 else None,
                }
            )
        elif status == "finished":
            fn = d.get("filename")
            if isinstance(fn, str) and fn:
                final_path["path"] = fn
            emit(
                {
                    "jobId": job_id,
                    "status": "saving",
                    "percent": 100.0,
                    "speedBps": 0,
                },
                force=True,
            )

    # Without FFmpeg muxing yet, select progressive single-file video+audio (or single audio stream)
    # so every finished download is immediately playable on Android.
    if audio_only:
        effective_format = format_selector or "bestaudio[ext=m4a]/bestaudio/best"
    elif format_selector and "+" not in format_selector:
        effective_format = f"{format_selector}/best[vcodec!=none][acodec!=none]/best"
    else:
        effective_format = "best[ext=mp4][vcodec!=none][acodec!=none]/best[vcodec!=none][acodec!=none]/best"

    ydl_opts: dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "socket_timeout": 30,
        "retries": 3,
        "fragment_retries": 5,
        "continuedl": True,
        "format": effective_format,
        "outtmpl": os.path.join(out_dir, "%(title).120B [%(id)s].%(ext)s"),
        "progress_hooks": [progress_hook],
        **_js_runtime_opts(qjs_path),
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            if _is_cancelled(job_id):
                return json.dumps({"ok": False, "code": "cancelled", "message": "Download cancelled"})

            resolved = final_path["path"]
            if not resolved or not os.path.isfile(resolved):
                if isinstance(info, dict):
                    candidate = ydl.prepare_filename(info)
                    if os.path.isfile(candidate):
                        resolved = candidate
            if not resolved or not os.path.isfile(resolved):
                files = [
                    os.path.join(out_dir, f)
                    for f in os.listdir(out_dir)
                    if os.path.isfile(os.path.join(out_dir, f)) and not f.endswith(".part")
                ]
                if files:
                    resolved = max(files, key=os.path.getmtime)

            if not resolved or not os.path.isfile(resolved):
                return json.dumps({"ok": False, "code": "no_output", "message": "Download finished but no output file was found."})

            filename = os.path.basename(resolved)
            mime_type = mimetypes.guess_type(filename)[0] or ("audio/mp4" if audio_only else "video/mp4")
            size_bytes = os.path.getsize(resolved)

            return json.dumps(
                {
                    "ok": True,
                    "filePath": resolved,
                    "filename": filename,
                    "mimeType": mime_type,
                    "fileSize": size_bytes,
                }
            )
    except _JobCancelled:
        return json.dumps({"ok": False, "code": "cancelled", "message": "Download cancelled"})
    except Exception as exc:
        return json.dumps({"ok": False, "code": "ytdlp", "message": str(exc)})
    finally:
        clear_cancelled(job_id)
