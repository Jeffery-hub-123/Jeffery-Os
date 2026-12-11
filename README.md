# NOVA Answer API

This project is API-only. It has no chat page or website interface.

## Setup

1. Install Node.js 22 or newer.
2. Extract this folder and open a terminal inside it.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your Google AI Studio key as `GEMINI_API_KEY` in `.env`.
6. Run `npm start`.

The API runs at `http://localhost:3000`.

## Ask a question

Send a POST request to `/ask` with JSON:

```json
{ "question": "Why is the sky blue?" }
```

Example:

```bash
curl -X POST http://localhost:3000/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"Why is the sky blue?"}'
```

The API returns only the answer field:

```json
{ "answer": "The sky looks blue because air molecules scatter blue sunlight more than most other colors." }
```

## Use from your own website

```javascript
const response = await fetch("https://YOUR-API-HOST/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question: "What is photosynthesis?" })
});

const data = await response.json();
console.log(data.answer);
```

Keep your Gemini API key on the server. Never put it in frontend/browser code. Add authentication and rate limiting before making this API public.

Create an API key at https://aistudio.google.com/apikey


## Included NOVA image

The ZIP includes `public/nova-avatar.png` alongside the API code. The same server serves it at:

`http://localhost:3000/nova-avatar.png`

The image is bundled in the project folder, so it will not be a separate missing download. The `/ask` endpoint remains API-only; the image is a separate static asset that a website can display if desired.
