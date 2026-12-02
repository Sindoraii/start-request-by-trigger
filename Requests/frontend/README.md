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

### `GET /lastNews`

Returns an array of the 4 latest news items.

**Response**

```json
[
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "pubDate": "2026-05-10T09:00:00.000Z",
    "title": "Scientists Discover New Species in Amazon Rainforest",
    "leadText": "Researchers have identified over 20 previously unknown species during a recent expedition."
  }
]
```

**Data model**

| Field      | Type   | Description                        |
|------------|--------|------------------------------------|
| `id`       | UUID   | Unique identifier of the news item |
| `pubDate`  | Date   | Publication date in ISO 8601 format |
| `title`    | string | Headline of the news item          |
| `leadText` | string | Short summary of the news item     |
