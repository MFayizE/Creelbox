`bun run dev` starts again: the launcher no longer asks the environment to
disable the sandbox the app itself enables, which killed the main process a
moment after startup. Pass `--no-sandbox` for the old behaviour.
