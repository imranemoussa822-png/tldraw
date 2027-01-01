// Minimal static server for the Pizza Hut Haramous staff dashboard.
// Usage: node apps/pizza-hut-staff/serve.mjs   (PORT defaults to 3000)
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('.', import.meta.url)))
const port = Number(process.env.PORT) || 3000
const host = process.env.HOST || '0.0.0.0'

const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.ico': 'image/x-icon',
}

const server = createServer(async (req, res) => {
	const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
	const filePath = resolve(join(root, normalize(urlPath === '/' ? '/index.html' : urlPath)))

	if (!filePath.startsWith(root)) {
		res.writeHead(403).end('Forbidden')
		return
	}

	try {
		const body = await readFile(filePath)
		res.writeHead(200, {
			'content-type': types[extname(filePath).toLowerCase()] || 'application/octet-stream',
			'cache-control': 'no-store',
		})
		res.end(body)
	} catch {
		res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found')
	}
})

server.listen(port, host, () => {
	console.log(`Pizza Hut Haramous staff dashboard on http://${host}:${port}`)
})
