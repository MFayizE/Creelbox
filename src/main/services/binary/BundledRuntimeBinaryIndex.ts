import type {RuntimeBinaryIndex} from '@shared/types.js'
import {FFMPEG_PACKAGE_PINS} from './FfmpegPackagePins.js'

const YT_DLP_VERSION = '2026.12.06'
const YT_DLP_RELEASE = `https://github.com/yt-dlp/yt-dlp/releases/download/${YT_DLP_VERSION}`

export const BUNDLED_RUNTIME_BINARY_INDEX: RuntimeBinaryIndex = {
	schemaVersion: 2,
	generatedAt: '2026-12-13T00:00:00.000Z',
	entries: [
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'win32', arch: 'x64', url: `${YT_DLP_RELEASE}/yt-dlp.exe`, mirrors: [], size: 23634477, sha256: 'ac8abef21e2c2a6a341cff7969b05497aad40390b22beb5ab1bd1cdcf8792df5', format: 'raw', executablePath: 'yt-dlp.exe'},
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'win32', arch: 'arm64', url: `${YT_DLP_RELEASE}/yt-dlp.exe`, mirrors: [], size: 23634477, sha256: 'ac8abef21e2c2a6a341cff7969b05497aad40390b22beb5ab1bd1cdcf8792df5', format: 'raw', executablePath: 'yt-dlp.exe'},
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'darwin', arch: 'x64', url: `${YT_DLP_RELEASE}/yt-dlp_macos`, mirrors: [], size: 37491008, sha256: '4cc85940e10e5d7f8705d1461dba87fda6d9f703fc3ea3de978349c4492c1417', format: 'raw', executablePath: 'yt-dlp'},
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'darwin', arch: 'arm64', url: `${YT_DLP_RELEASE}/yt-dlp_macos`, mirrors: [], size: 37491008, sha256: '4cc85940e10e5d7f8705d1461dba87fda6d9f703fc3ea3de978349c4492c1417', format: 'raw', executablePath: 'yt-dlp'},
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'linux', arch: 'x64', url: `${YT_DLP_RELEASE}/yt-dlp_linux`, mirrors: [], size: 41146552, sha256: 'babeaad74de6d6457ea026b3934fff8de57e0d65a353d93895957af07c427046', format: 'raw', executablePath: 'yt-dlp'},
		{id: 'yt-dlp', channel: 'stable', provider: 'github', version: YT_DLP_VERSION, platform: 'linux', arch: 'arm64', url: `${YT_DLP_RELEASE}/yt-dlp_linux_aarch64`, mirrors: [], size: 40762104, sha256: '08f4e51c5b8ed97db1a9ee4b0a30d4865472223f8ebb8684dc343f726e2cac31', format: 'raw', executablePath: 'yt-dlp'},
		...FFMPEG_PACKAGE_PINS
	]
}
