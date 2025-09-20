const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000; // must match proxy target

// Basic healthy HTML response so the preview works
app.get('/', (_req, res) => {
  res.set('Content-Type', 'text/html');
  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Project Placeholder</title>
    <style>
      :root { --bg: #0f172a; --fg: #e2e8f0; --accent: #3b82f6; }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif; background: var(--bg); color: var(--fg); display: grid; place-items: center; min-height: 100vh; }
      .viewport-center { text-align: center; padding: 24px; }
      .app-title { font-size: 24px; font-weight: 600; margin: 0 0 12px; }
      .status-note { opacity: .85; margin: 0 0 20px; }
      .pill { display: inline-block; background: rgba(59,130,246,.15); color: var(--accent); border: 1px solid rgba(59,130,246,.3); padding: 8px 12px; border-radius: 999px; font-weight: 600; }
    </style>
  </head>
  <body>
    <main class="viewport-center">
      <h1 class="app-title">Development server is running</h1>
      <p class="status-note">No application code detected yet. You can sync or add your app files and the server will continue serving.</p>
      <span class="pill">Port ${PORT}</span>
    </main>
  </body>
</html>`);
});

// Serve any static assets if present
app.use('/public', express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Dev server listening on http://localhost:${PORT}`);
});
