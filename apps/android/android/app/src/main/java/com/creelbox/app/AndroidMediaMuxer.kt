package com.creelbox.app

import android.media.MediaCodec
import android.media.MediaExtractor
import android.media.MediaFormat
import android.media.MediaMuxer
import java.io.File
import java.nio.ByteBuffer

/**
 * Lossless on-device video+audio muxer backed by Android's built-in MediaExtractor + MediaMuxer.
 * Copies compressed packets directly (no re-encoding), supporting MP4 (H.264/HEVC/AV1 + AAC)
 * and WebM (VP9/AV1 + Opus/Vorbis) with zero third-party native binary overhead.
 */
object AndroidMediaMuxer {

    private const val BUFFER_SIZE = 2 * 1024 * 1024 // 2 MiB per sample buffer

    fun mux(videoFile: File, audioFile: File, outputFile: File, isWebm: Boolean): File {
        if (outputFile.exists()) outputFile.delete()
        val videoExtractor = MediaExtractor()
        val audioExtractor = MediaExtractor()
        val format = if (isWebm) {
            MediaMuxer.OutputFormat.MUXER_OUTPUT_WEBM
        } else {
            MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4
        }
        val muxer = MediaMuxer(outputFile.absolutePath, format)

        try {
            videoExtractor.setDataSource(videoFile.absolutePath)
            val videoTrackIndex = findTrack(videoExtractor, "video/")
                ?: throw IllegalStateException("No video track found in ${videoFile.name}")
            videoExtractor.selectTrack(videoTrackIndex)
            val videoFormat = videoExtractor.getTrackFormat(videoTrackIndex)

            audioExtractor.setDataSource(audioFile.absolutePath)
            val audioTrackIndex = findTrack(audioExtractor, "audio/")
                ?: throw IllegalStateException("No audio track found in ${audioFile.name}")
            audioExtractor.selectTrack(audioTrackIndex)
            val audioFormat = audioExtractor.getTrackFormat(audioTrackIndex)

            val outVideoTrack = muxer.addTrack(videoFormat)
            val outAudioTrack = muxer.addTrack(audioFormat)
            muxer.start()

            val buffer = ByteBuffer.allocate(BUFFER_SIZE)
            copyTrack(videoExtractor, muxer, outVideoTrack, buffer)
            copyTrack(audioExtractor, muxer, outAudioTrack, buffer)

            muxer.stop()
            return outputFile
        } catch (e: Exception) {
            outputFile.delete()
            throw e
        } finally {
            try {
                muxer.release()
            } catch (_: Exception) {
            }
            try {
                videoExtractor.release()
            } catch (_: Exception) {
            }
            try {
                audioExtractor.release()
            } catch (_: Exception) {
            }
        }
    }

    private fun findTrack(extractor: MediaExtractor, mimePrefix: String): Int? {
        for (i in 0 until extractor.trackCount) {
            val fmt = extractor.getTrackFormat(i)
            val mime = fmt.getString(MediaFormat.KEY_MIME) ?: continue
            if (mime.startsWith(mimePrefix)) return i
        }
        return null
    }

    private fun copyTrack(
        extractor: MediaExtractor,
        muxer: MediaMuxer,
        muxerTrackIndex: Int,
        buffer: ByteBuffer
    ) {
        val info = MediaCodec.BufferInfo()
        var lastPts = -1L
        while (true) {
            buffer.clear()
            val sampleSize = extractor.readSampleData(buffer, 0)
            if (sampleSize < 0) break

            val sampleTime = extractor.sampleTime
            val pts = if (sampleTime < 0L) 0L else if (sampleTime < lastPts) lastPts else sampleTime
            lastPts = pts

            info.offset = 0
            info.size = sampleSize
            info.presentationTimeUs = pts
            info.flags = mapSampleFlags(extractor.sampleFlags)

            muxer.writeSampleData(muxerTrackIndex, buffer, info)
            if (!extractor.advance()) break
        }
    }

    private fun mapSampleFlags(sampleFlags: Int): Int {
        var flags = 0
        if ((sampleFlags and MediaExtractor.SAMPLE_FLAG_SYNC) != 0) {
            flags = flags or MediaCodec.BUFFER_FLAG_KEY_FRAME
        }
        if ((sampleFlags and MediaExtractor.SAMPLE_FLAG_PARTIAL_FRAME) != 0) {
            flags = flags or MediaCodec.BUFFER_FLAG_PARTIAL_FRAME
        }
        return flags
    }
}
