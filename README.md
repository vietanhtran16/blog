# Blog by Viet Anh Tran

The Gatsby 2 blog remains the production application. The `start/` directory is
an independently installed and run TanStack Start foundation for an incremental
migration; none of the commands below install or build the root Gatsby package.

## Requirements and setup

Use Node.js 22.22.0 or newer in the Node.js 22 release line, with npm 10. From
the repository root:

```sh
cd start
npm ci
```

## Development

Start the development server at `http://localhost:3000`:

```sh
npm run dev
```

## Verify and build

Run the isolated application's checks and production build from `start/`:

```sh
npm run typecheck
npm test
npm run build
```

After building, run the automated production smoke test. It starts the built
server, requests `/`, requires a successful response, and verifies that the
server-rendered HTML contains `Blog by Viet Anh Tran`:

```sh
npm run smoke
```

## Production preview

Build and start the production server locally:

```sh
npm run build
npm run start
```

The server defaults to `http://localhost:3000`. Set `PORT` to use another port.
This command is for local verification only; the existing GitHub Pages workflow
continues to build and publish Gatsby.

## Next migration increments

1. Read the existing Markdown and frontmatter without moving or rewriting it.
2. Preserve the existing URL slugs and verify redirects are unnecessary.
3. Add article and standalone page routes incrementally.
4. Reach RSS and sitemap output parity.
5. Establish static deployment parity before changing the production workflow.
