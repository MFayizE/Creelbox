import fs from 'node:fs/promises'
import path from 'node:path'
import {Client} from '@modelcontextprotocol/client'
import {InMemoryTransport} from '@modelcontextprotocol/server'
import {controlError} from 'creelbox-control'
import {afterEach, describe, expect, it} from 'vite-plus/test'
import {CreelboxClient, NOT_RUNNING_MESSAGE} from '../src/client'
import {createCreelboxMcpServer, TOOL_NAMES} from '../src/tools'
import {createSandbox, FakeApp, type FakeAppOptions, type Sandbox} from './fakeApp'

const cleanups: Array<() => Promise<void>> = []

afterEach(async () => {
	for (const cleanup of cleanups.splice(0).reverse()) await cleanup()
})

async function sandbox(): Promise<Sandbox> {
	const created = await createSandbox()
	cleanups.push(created.cleanup)
	return created
}

async function startApp(options: FakeAppOptions): Promise<FakeApp> {
	const app = new FakeApp(options)
	await app.start()
	cleanups.push(() => app.stop())
	return app
}

async function connect(box: Sandbox): Promise<Client> {
	const creelbox = new CreelboxClient({environment: {platform: process.platform, homedir: path.join(box.root, 'home'), env: {CREELBOX_USER_DATA: box.userDataDir, CREELBOX_MCP_CONFIG_DIR: box.configDir}}})
	const server = createCreelboxMcpServer(creelbox)
	// Both halves of a linked pair come from one package.
	const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()
	await server.connect(serverTransport)
	const client = new Client({name: 'test', version: '0.0.0'})
	await client.connect(clientTransport)
	cleanups.push(async () => {
		await client.close()
		await server.close()
	})
	return client
}

// Allows the bridge in the fake app, the way a user would click Allow.
async function allowBridge(app: FakeApp, client: Client): Promise<void> {
	await client.callTool({name: 'creelbox_status', arguments: {}})
	app.allow(app.pendingApprovals()[0] ?? '')
	await client.callTool({name: 'creelbox_status', arguments: {}})
}

function textOf(result: Awaited<ReturnType<Client['callTool']>>): string {
	const [first] = result.content
	if (first?.type !== 'text') throw new Error('expected a text block')
	return first.text
}

describe('MCP server with Creelbox closed', () => {
	it('initializes and lists every tool, without list_changed', async () => {
		const box = await sandbox()
		const client = await connect(box)

		expect(client.getServerCapabilities()?.tools?.listChanged).toBe(false)
		const {tools} = await client.listTools()
		expect(tools.map(tool => tool.name).sort()).toEqual([...TOOL_NAMES].sort())
		for (const tool of tools) {
			expect(tool.description).toBeTruthy()
			expect(tool.inputSchema.type).toBe('object')
		}
	})

	it('answers a tool call with isError and the not-running text', async () => {
		const box = await sandbox()
		const client = await connect(box)

		const result = await client.callTool({name: 'creelbox_status', arguments: {}})

		expect(result.isError).toBe(true)
		expect(textOf(result)).toBe(NOT_RUNNING_MESSAGE)
	})
})

describe('MCP tools against the app', () => {
	it('creelbox_add_link returns the intake handle and sends a fresh requestId', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await allowBridge(app, client)

		const first = await client.callTool({name: 'creelbox_add_link', arguments: {url: 'https://www.youtube.com/watch?v=abc', profile: {kind: 'builtin', id: 'best'}, playlistMode: 'video'}})
		await client.callTool({name: 'creelbox_add_link', arguments: {url: 'https://www.youtube.com/watch?v=abc'}})

		expect(first.isError).toBeFalsy()
		expect(JSON.parse(textOf(first))).toEqual({intakeId: 'i1', placeholderId: 'q1'})
		expect(first.structuredContent).toEqual({intakeId: 'i1', placeholderId: 'q1'})
		const adds = app.requests.filter(request => request.method === 'links.add')
		expect(adds[0]?.params).toMatchObject({url: 'https://www.youtube.com/watch?v=abc', profile: {kind: 'builtin', id: 'best'}, playlistMode: 'video'})
		const ids = adds.map(add => (add.params as {requestId: string}).requestId)
		expect(ids[0]).toMatch(/^[0-9a-f-]{36}$/)
		expect(ids[0]).not.toBe(ids[1])
	})

	it('creelbox_add_link keeps a requestId the caller passes', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await allowBridge(app, client)

		await client.callTool({name: 'creelbox_add_link', arguments: {url: 'https://example.com/v', requestId: 'mine-1'}})

		expect(app.requests.at(-1)?.params).toMatchObject({requestId: 'mine-1'})
	})

	it('turns a Control API error into isError text with its next step', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a'), handlers: {'queue.get': () => ({error: controlError('not_found', 'No queue item q9.')})}})
		const client = await connect(box)
		await allowBridge(app, client)

		const result = await client.callTool({name: 'creelbox_get', arguments: {itemId: 'q9'}})

		expect(result.isError).toBe(true)
		expect(textOf(result)).toContain('No queue item q9.')
		expect(textOf(result)).toContain('Check the id with queue.list')
	})

	it('maps each coarse tool to its Control API method', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await allowBridge(app, client)
		const calls: Array<[string, Record<string, unknown>, string, unknown]> = [
			['creelbox_get', {intakeId: 'i1'}, 'intake.get', {intakeId: 'i1'}],
			['creelbox_get', {itemId: 'q1'}, 'queue.get', {itemId: 'q1'}],
			['creelbox_list_queue', {limit: 10}, 'queue.list', {limit: 10}],
			['creelbox_wait', {intakeId: 'i1', until: 'done', timeoutMs: 1000}, 'wait', {intakeId: 'i1', until: 'done', timeoutMs: 1000}],
			['creelbox_wait', {itemId: 'q1'}, 'wait', {itemId: 'q1', until: 'settled', timeoutMs: 50_000}],
			['creelbox_item_action', {action: 'pause', itemId: 'q1'}, 'queue.pause', {itemId: 'q1'}],
			['creelbox_item_action', {action: 'remove', itemId: 'q1'}, 'queue.remove', {itemId: 'q1'}],
			['creelbox_queue_action', {action: 'pauseAll'}, 'queue.pauseAll', {}],
			['creelbox_answer_intake', {action: 'choose', intakeId: 'i1', take: 'first', count: 3}, 'intake.choose', {intakeId: 'i1', take: 'first', count: 3}]
		]

		for (const [name, args, method, params] of calls) {
			const result = await client.callTool({name, arguments: args})
			expect(result.isError, `${name} ${JSON.stringify(args)}: ${textOf(result)}`).toBeFalsy()
			expect(app.requests.at(-1)).toEqual({method, params})
		}
	})

	it('creelbox_status returns the status and the profiles together', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await allowBridge(app, client)

		const result = await client.callTool({name: 'creelbox_status', arguments: {}})

		expect(result.structuredContent).toMatchObject({status: {ready: true}, profiles: {active: {kind: 'builtin', id: 'best'}}})
	})

	it('refuses arguments that do not make one Control API request, without calling the app', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await allowBridge(app, client)
		const before = app.connections.length

		for (const args of [{}, {itemId: 'q1', intakeId: 'i1'}]) {
			const result = await client.callTool({name: 'creelbox_get', arguments: args})
			expect(result.isError).toBe(true)
		}
		const choose = await client.callTool({name: 'creelbox_answer_intake', arguments: {action: 'choose', intakeId: 'i1', take: 'first'}})
		expect(choose.isError).toBe(true)

		expect(app.connections.length).toBe(before)
	})

	it.skipIf(process.platform === 'win32')('returns the intake handle plus a warning block when the issued secret could not be saved', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a')})
		const client = await connect(box)
		await client.callTool({name: 'creelbox_status', arguments: {}})
		app.allow(app.pendingApprovals()[0] ?? '')
		await fs.chmod(box.configDir, 0o500)
		cleanups.push(() => fs.chmod(box.configDir, 0o700))

		const result = await client.callTool({name: 'creelbox_add_link', arguments: {url: 'https://example.com/v'}})

		expect(result.isError).toBeFalsy()
		expect(JSON.parse(textOf(result))).toEqual({intakeId: 'i1', placeholderId: 'q1'})
		expect(result.structuredContent).toEqual({intakeId: 'i1', placeholderId: 'q1'})
		const warning = result.content[1]
		expect(warning?.type === 'text' ? warning.text : '').toContain(box.configDir)
	})

	it('closes the Creelbox connection when the MCP client cancels a call', async () => {
		const box = await sandbox()
		const app = await startApp({userDataDir: box.userDataDir, socketPath: box.socketPath('a'), handlers: {wait: () => ({silent: true})}})
		const client = await connect(box)
		await allowBridge(app, client)
		const controller = new AbortController()

		const pending = client.callTool({name: 'creelbox_wait', arguments: {itemId: 'q1', timeoutMs: 240_000}}, {signal: controller.signal})
		await until(() => app.requests.some(request => request.method === 'wait'))
		controller.abort()
		await expect(pending).rejects.toThrow()

		await until(() => app.openConnections() === 0)
	})
})

async function until(predicate: () => boolean, timeoutMs = 2000): Promise<void> {
	const deadline = Date.now() + timeoutMs
	while (!predicate()) {
		if (Date.now() > deadline) throw new Error('condition not reached in time')
		await new Promise(resolve => setTimeout(resolve, 10))
	}
}
