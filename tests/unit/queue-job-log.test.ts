import {describe, expect, it} from 'vite-plus/test'
import {QUEUE_LOG_MAX_JOBS, QUEUE_LOG_MAX_LINES, QueueJobLog} from '@main/services/download/queueJobLog.js'

describe('what a download said about itself', () => {
	it('keeps the lines of a job in the order they were written', () => {
		const log = new QueueJobLog()
		log.record('job-1', '[download] Destination: C:\\Downloads\\clip.mp4')
		log.record('job-1', '[download]  42.0% of 514.00MiB at 24.80MiB/s')

		expect(log.read('job-1')).toEqual(['[download] Destination: C:\\Downloads\\clip.mp4', '[download]  42.0% of 514.00MiB at 24.80MiB/s'])
	})

	it('answers nothing for a job that wrote nothing, and for no job at all', () => {
		const log = new QueueJobLog()
		expect(log.read('never-ran')).toEqual([])
		expect(log.read(undefined)).toEqual([])
	})

	it('leaves out blank lines and the trailing space on the rest', () => {
		const log = new QueueJobLog()
		log.record('job-1', '   ')
		log.record('job-1', '')
		log.record('job-1', 'warning: something   ')

		expect(log.read('job-1')).toEqual(['warning: something'])
	})

	it('drops the oldest lines rather than growing without bound', () => {
		const log = new QueueJobLog()
		for (let index = 0; index < QUEUE_LOG_MAX_LINES + 50; index++) log.record('job-1', `line ${index}`)

		const lines = log.read('job-1')
		expect(lines).toHaveLength(QUEUE_LOG_MAX_LINES)
		expect(lines[0]).toBe('line 50')
		expect(lines.at(-1)).toBe(`line ${QUEUE_LOG_MAX_LINES + 49}`)
	})

	it('drops the job written longest ago once too many are held', () => {
		const log = new QueueJobLog()
		for (let index = 0; index < QUEUE_LOG_MAX_JOBS + 5; index++) log.record(`job-${index}`, 'a line')

		expect(log.size()).toBe(QUEUE_LOG_MAX_JOBS)
		expect(log.read('job-0')).toEqual([])
		expect(log.read(`job-${QUEUE_LOG_MAX_JOBS + 4}`)).toEqual(['a line'])
	})

	it('keeps a job alive while it is still writing', () => {
		const log = new QueueJobLog()
		log.record('old', 'first')
		for (let index = 0; index < QUEUE_LOG_MAX_JOBS - 1; index++) log.record(`job-${index}`, 'a line')
		log.record('old', 'still going')
		log.record('newest', 'a line')

		expect(log.read('old')).toEqual(['first', 'still going'])
	})

	it('forgets a job when its row goes', () => {
		const log = new QueueJobLog()
		log.record('job-1', 'a line')
		log.forget('job-1')

		expect(log.read('job-1')).toEqual([])
	})
})
