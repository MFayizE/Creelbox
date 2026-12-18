import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import path from 'node:path'

const QUICKJS_VERSION = 'v0.18.0'
const JNI_LIBS_DIR = path.resolve(import.meta.dirname, '../android/app/src/main/jniLibs')

const ASSETS: readonly {abi: string; asset: string; sha256: string}[] = [
	{abi: 'arm64-v8a', asset: 'qjs-linux-aarch64', sha256: '2c005c7171424a598d31c53c8dc4a0ae2e4958eb6fbb37908c885a307c78187c'},
	{abi: 'x86_64', asset: 'qjs-linux-x86_64', sha256: '85ded23b9fabe8c1644fc40a8d2bbdd71157affcbd807359c618cc717ee24d7d'}
]

function sha256Hex(bytes: Uint8Array): string {
	return createHash('sha256').update(bytes).digest('hex')
}

async function ensureQuickJs(): Promise<void> {
	for (const {abi, asset, sha256} of ASSETS) {
		const outDir = path.join(JNI_LIBS_DIR, abi)
		const outPath = path.join(outDir, 'libqjs.so')

		if (existsSync(outPath) && sha256Hex(readFileSync(outPath)) === sha256) {
			console.log(`[quickjs] ${abi}/libqjs.so already verified (${QUICKJS_VERSION})`)
			continue
		}

		const url = `https://github.com/quickjs-ng/quickjs/releases/download/${QUICKJS_VERSION}/${asset}`
		console.log(`[quickjs] downloading ${url}`)
		const res = await fetch(url)
		if (!res.ok) throw new Error(`Failed to download ${url}: HTTP ${res.status}`)
		const bytes = new Uint8Array(await res.arrayBuffer())
		const actual = sha256Hex(bytes)
		if (actual !== sha256) {
			throw new Error(`SHA-256 mismatch for ${asset}: expected ${sha256}, got ${actual}`)
		}
		mkdirSync(outDir, {recursive: true})
		writeFileSync(outPath, bytes)
		console.log(`[quickjs] verified and installed ${abi}/libqjs.so (${bytes.byteLength} bytes)`)
	}
}

await ensureQuickJs()
