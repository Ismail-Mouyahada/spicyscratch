# SpicyScratch

A hand-drawn style collaborative whiteboard. SpicyScratch is my rebranded and customised fork of [Excalidraw](https://github.com/excalidraw/excalidraw), which I use to learn how a large TypeScript monorepo is organised, built and shipped.

## What I changed

- Full rebrand of the app and packages (`@spicyscratch/*`)
- Docker image and docker-compose setup for self-hosting
- CI workflows adapted for the fork
- Vercel configuration for the web app

## Tech Stack

- React, TypeScript, Vite
- Yarn workspaces monorepo
- Socket.IO collaboration, Firebase storage
- Vitest, Docker

## Getting Started

```bash
git clone https://github.com/ghostland-dev/spicyscratch.git
cd spicyscratch
yarn install
yarn start
```

Or with Docker: `docker compose up --build`.

## Credits

Based on [Excalidraw](https://github.com/excalidraw/excalidraw), released under the MIT License (see `LICENSE`).

## Author

Fork maintained by **Ismail.M**, Software Engineer & DevOps

- GitHub: [@ghostland-dev](https://github.com/ghostland-dev)
- Website: [ismail-mouyahada.com](https://www.ismail-mouyahada.com)
