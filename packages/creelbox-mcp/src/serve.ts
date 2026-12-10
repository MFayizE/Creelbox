import {StdioServerTransport} from '@modelcontextprotocol/server/stdio'
import type {CreelboxClient} from './client'
import {createCreelboxMcpServer} from './tools'

// Serves MCP on stdin/stdout until the client closes the stream. It starts and
// lists its tools while Creelbox is closed; each tool call looks for the app anew.
export async function serveStdio(client: CreelboxClient): Promise<void> {
	const server = createCreelboxMcpServer(client)
	const closed = new Promise<void>(resolve => {
		server.server.onclose = () => resolve()
	})
	await server.connect(new StdioServerTransport())
	await closed
}
