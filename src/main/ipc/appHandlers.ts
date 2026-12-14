import log from 'electron-log/main.js'
import {z} from 'zod'
import {ensureMainLocale} from '@main/i18n.js'
import {IPC_CHANNELS} from '@shared/ipc.js'
import {supportedLangSchema} from '@shared/schemas.js'
import type {SupportedLang} from '@shared/i18n/types.js'
import type {WarmupService} from '@main/services/WarmupService.js'
import type {BinaryManager} from '@main/services/BinaryManager.js'
import {createAppError} from '@main/utils/errorFactory.js'
import {ok} from '@shared/result.js'
import {handleRaw, toUnknownFailure} from './utils.js'

interface AppHandlerDeps {
	warmupService: WarmupService
	binaryManager: BinaryManager
	languageRef: {current: SupportedLang}
	// The native menu is labelled in the app language; macOS only, so absent elsewhere.
	onLanguageChanged?: () => void
}

const warmUpInputSchema = z.object({force: z.boolean().optional()}).optional()

export function registerAppHandlers(deps: AppHandlerDeps): void {
	const {warmupService, binaryManager, languageRef, onLanguageChanged} = deps

	handleRaw(IPC_CHANNELS.appWarmUp, (_, payload: unknown) => {
		const parsed = warmUpInputSchema.safeParse(payload)
		if (!parsed.success) {
			const issue = parsed.error.issues[0]?.message ?? 'Invalid warmup payload'
			log.warn('app:warmUp rejected — invalid payload', {issue})
			throw createAppError('validation', issue)
		}
		return warmupService.run(parsed.data ?? {})
	})

	handleRaw(IPC_CHANNELS.appCancelWarmup, () => {
		warmupService.cancel()
	})

	handleRaw(IPC_CHANNELS.appInstallYtDlpHomebrew, async () => {
		try {
			const installedPath = await binaryManager.installYtDlpWithHomebrew()
			return ok({installedPath})
		} catch (error) {
			return toUnknownFailure(error)
		}
	})

	handleRaw(IPC_CHANNELS.appInstallYtDlpWinget, async () => {
		try {
			const installedPath = await binaryManager.installYtDlpWithWinget()
			return ok({installedPath})
		} catch (error) {
			return toUnknownFailure(error)
		}
	})

	handleRaw(IPC_CHANNELS.appInstallFfmpegHomebrew, async () => {
		try {
			return ok(await binaryManager.installFfmpegWithHomebrew())
		} catch (error) {
			return toUnknownFailure(error)
		}
	})

	handleRaw(IPC_CHANNELS.appInstallFfmpegWinget, async () => {
		try {
			return ok(await binaryManager.installFfmpegWithWinget())
		} catch (error) {
			return toUnknownFailure(error)
		}
	})

	handleRaw(IPC_CHANNELS.appSetLanguage, (_, payload: unknown) => {
		const parsed = supportedLangSchema.safeParse(payload)
		if (parsed.success) {
			languageRef.current = parsed.data
			void ensureMainLocale(parsed.data).then(() => {
				if (languageRef.current === parsed.data) onLanguageChanged?.()
			})
		} else {
			log.warn('app:setLanguage rejected — invalid language', {payload})
		}
	})
}
