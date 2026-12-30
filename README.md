# Express Deploy Vercel

Express API assignment with `GET /profiles` and `POST /posts` endpoints.

## Run locally

```sh
npm install
npm start
```

Open `http://localhost:3000/profiles` to see the profile response.

`POST /posts` creates a post in PostgreSQL. Send JSON with `title`, `image`, and `content`; `description` is optional, and `category_id` and `status_id` can be positive integer IDs or `null`.

Example request body:

```json
{
  "title": "My new post",
  "image": "https://example.com/post-image.jpg",
  "category_id": 1,
  "description": "A short summary",
  "content": "The full post content",
  "status_id": 1
}
```

## Connect PostgreSQL

Create a `.env` file in the project root and add the Supabase direct connection URI:

```env
CONNECTION_STRING=postgresql://postgres:<YOUR-DATABASE-PASSWORD>@<HOST>:5432/postgres
```

Replace the placeholders with the URI from Supabase. Keep `.env` private; it is excluded by `.gitignore`.
The database pool is exported from `utils/db.mjs` for API routes to import when they need to run queries.
