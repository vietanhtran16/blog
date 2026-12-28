import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'

const expectedTitle = 'Blog by Viet Anh Tran'
const port = 4173
const url = `http://127.0.0.1:${port}/`
const server = spawn(process.execPath, ['.output/server/index.mjs'], {
  env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) },
  stdio: ['ignore', 'pipe', 'pipe'],
})

let serverOutput = ''
server.stdout.on('data', (chunk) => {
  serverOutput += chunk
})
server.stderr.on('data', (chunk) => {
  serverOutput += chunk
})

try {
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
