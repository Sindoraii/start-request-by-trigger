## How to run dev server

### Backend

Navigate to the `backend` directory and install dependencies:

```bash
cd backend
npm install
```

Start the development server with hot reload:

```bash
npm run dev
```

The server will start on `http://localhost:3000` and automatically restart on file changes.

### Frontend

Navigate to the `frontend` directory and install dependencies:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Endpoint and response data model

### `GET /article?random=true`

Returns a randomly selected article.

**Response**

```json
{
  "id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
  "pubDate": "2026-05-09T11:30:00.000Z",
  "author": "Carlos Rivera",
  "title": "Global Renewable Energy Capacity Hits Record High",
  "content": "Solar and wind installations pushed total renewable capacity past 4,000 GW worldwide..."
}
```

**Data model**

| Field     | Type   | Description                          |
|-----------|--------|--------------------------------------|
| `id`      | UUID   | Unique identifier of the article     |
| `pubDate` | Date   | Publication date in ISO 8601 format  |
| `author`  | string | Name of the article author           |
| `title`   | string | Headline of the article              |
| `content` | string | Full body text of the article        |
