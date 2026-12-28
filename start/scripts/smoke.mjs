import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'

const expectedTitle = 'Blog by Viet Anh Tran'
const server = spawn(process.execPath, ['.output/server/index.mjs'], {
  // Let the operating system choose an unused port. The URL is read from this
  // process's startup message, so a different server cannot satisfy the test.
  env: { ...process.env, HOST: '127.0.0.1', PORT: '0' },
  stdio: ['ignore', 'pipe', 'pipe'],
})

let serverOutput = ''

const serverUrl = new Promise((resolve, reject) => {
  const timeout = setTimeout(() => {
    reject(new Error(`Production server did not start.\n${serverOutput}`))
  }, 10_000)

  const captureOutput = (chunk) => {
    serverOutput += chunk
    const match = serverOutput.match(/Listening on:\s+(http:\/\/127\.0\.0\.1:\d+\/)/)
    if (match) {
      clearTimeout(timeout)
      resolve(match[1])
    }
  }

  server.stdout.on('data', captureOutput)
  server.stderr.on('data', captureOutput)
  server.once('exit', (code, signal) => {
    clearTimeout(timeout)
    reject(
      new Error(
        `Production server exited before listening (code ${code}, signal ${signal}).\n${serverOutput}`,
      ),
    )
  })
})

try {
  const url = await serverUrl
  let response
  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Production server exited early.\n${serverOutput}`)
    }

    try {
      response = await fetch(url)
      break
    } catch {
      await delay(250)
    }
  }

  if (!response) {
    throw new Error(`Production server did not respond at ${url}.\n${serverOutput}`)
  }

  const html = await response.text()
  if (!response.ok) {
    throw new Error(`Expected a successful response, received ${response.status}.`)
  }
  if (!html.includes(expectedTitle)) {
    throw new Error(`Server-rendered HTML did not contain "${expectedTitle}".`)
  }

  console.log(`Smoke test passed: ${url} returned ${response.status} with the blog title.`)
} finally {
  server.kill('SIGTERM')
}
