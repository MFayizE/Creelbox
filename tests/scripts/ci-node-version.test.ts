import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {describe, expect, it} from 'vite-plus/test'

async function readWorkflow(path: string): Promise<string> {
	return readFile(join(process.cwd(), path), 'utf8')
}

describe('CI Node version pin', () => {
	it('uses the repo Node version file for check gates', async () => {
		// runtime-binaries.yml published to a repo this fork does not own and was removed.
		const [ci, release] = await Promise.all([readWorkflow('.github/workflows/ci.yml'), readWorkflow('.github/workflows/release.yml')])

		expect(ci).toContain('node-version-file: .node-version')
		expect(release).toContain('node-version-file: .node-version')
		expect(ci).not.toMatch(/node-version:\s*['"]?22/)
		expect(release).not.toMatch(/node-version:\s*['"]?22/)
	})
})
