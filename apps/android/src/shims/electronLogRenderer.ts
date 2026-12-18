interface ScopedLogger {
	debug: (...args: unknown[]) => void
	info: (...args: unknown[]) => void
	warn: (...args: unknown[]) => void
	error: (...args: unknown[]) => void
}

function createScopedLogger(prefix: string): ScopedLogger {
	const tag = `[creelbox:${prefix}]`
	return {debug: (...args: unknown[]) => console.debug(tag, ...args), info: (...args: unknown[]) => console.info(tag, ...args), warn: (...args: unknown[]) => console.warn(tag, ...args), error: (...args: unknown[]) => console.error(tag, ...args)}
}

const androidRendererLog = {...createScopedLogger('renderer'), scope: (name: string): ScopedLogger => createScopedLogger(name)}

export default androidRendererLog
