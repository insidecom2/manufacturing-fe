# Manufacturing Prototype Frontend

Frontend application built with Next.js. The instructions below run the frontend locally and connect it to the backend at `http://localhost:8080`.

## Requirements

- Node.js and npm
- The backend running locally (see [Backend setup](https://github.com/insidecom2/manufacturing-api/blob/master/README.md))

## Install and run

From the `manufacturing-fe` directory:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The local `.env` should point to the backend:

```env
API_ENDPOINT=http://localhost:8080
API_PREFIX=/api/v1
```

If you change these values, restart the development server. Keep local environment files out of commits.

## Other commands

```bash
npm run build
npm run start
npm run lint
```
