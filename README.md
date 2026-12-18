# Mesh AI API

Mesh AI is a TypeScript and Express API scaffold for an AI-assisted document and chat application. It provides starter endpoints for user authentication, chat management, document management and ingestion, and queries, along with a health check.

> **Current status:** This repository is an early scaffold. Most endpoints return placeholder data; there is no database, persistent chat or document storage, real authentication, document-processing pipeline, or AI-backed query answering yet.

## Requirements

- Node.js
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server with automatic reloads:

```bash
npm run dev
```

The server listens on port `3000` by default. Set the `PORT` environment variable to use a different port.

To compile and run the production build:

```bash
npm run build
npm start
```

## API

All endpoints accept and return JSON where applicable. Successful responses generally use a `{ "success": true, "data": ..., "error": null }` envelope.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health/` | Check whether the service is running |
| `GET` | `/auth/me` | Return the current-user placeholder |
| `POST` | `/auth/register` | Register-user stub |
| `POST` | `/auth/login` | Login stub |
| `POST` | `/chats` | Create-chat stub |
| `GET` | `/chats` | List chats (currently empty) |
| `GET` | `/chats/:id` | Return a chat placeholder |
| `PATCH` | `/chats/:id` | Update-chat stub |
| `DELETE` | `/chats/:id` | Delete-chat stub |
| `POST` | `/chats/:id/messages` | Add-message stub |
| `POST` | `/documents` | Create a document placeholder |
| `GET` | `/documents` | List documents (currently empty) |
| `GET` | `/documents/:id` | Return a document placeholder |
| `PATCH` | `/documents/:id` | Update a document placeholder |
| `DELETE` | `/documents/:id` | Delete a document placeholder |
| `POST` | `/documents/:id/ingest` | Return a placeholder ingestion status |
| `POST` | `/query` | Return a placeholder answer |

Unknown routes return a JSON `404` response. Server errors are logged and returned as JSON `500` responses.

## Available scripts

- `npm run dev` — run the TypeScript server with `nodemon` and `tsx`
- `npm run build` — compile TypeScript into `dist/`
- `npm start` — run the compiled server
- `npm run lint` — lint the `src/` directory

There is currently no test suite configured.
