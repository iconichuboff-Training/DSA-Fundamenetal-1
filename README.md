# ClassBoard Live — Java & DSA Classroom Visualizer

A mobile-first, real-time web app for teaching Java and Data Structures & Algorithms. Teach on a physical blackboard while students follow animated, step-by-step visuals on their phones — zero audio, video, login, or app installation required.

## Quick Start (Zero-Setup Local Demo Mode)

When Supabase environment variables are not configured, the app automatically runs in **Local Demo Mode** using the browser `BroadcastChannel` API + `localStorage` snapshot. You can test **Tutor** and **Student** views side-by-side in two browser tabs:

```bash
npm install
npm run dev
```

1. Open `http://localhost:5173` and click **Create Room & Open Remote** (`/host?room=CODE`).
2. Tap **QR** on the Tutor Remote and click **Open** (opens `/live?room=CODE` in a new tab).
3. Step through topics, toggle Lock/Unlock, Play/Pause auto-step, and tap **Got It** / **Re-explain** on the student tab to watch live two-way sync.

## Connecting Supabase Realtime

1. Create a free Supabase project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your project credentials:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
4. No database tables are required — ClassBoard Live uses **Supabase Realtime Broadcast** and **Presence** channels directly (`classboard:<ROOM_CODE>`).

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables**.
3. `vercel.json` is already configured with SPA rewrites so `/host` and `/live?room=CODE` work cleanly on direct load and QR scans.

## Real-Time Sync Payload

Every state transition broadcasts a lightweight JSON object:

```json
{
  "topic": "sort-bubble",
  "step": 4,
  "locked": true,
  "playing": false
}
```

## Included Curriculum (14 Interactive Topics)

1. **Java Fundamentals**: `java-basics`
2. **Control Statements**: `control-statements-two-sum`
3. **Arrays**: `arrays-index`
4. **Practice Questions**: `practice-sum-two-numbers`, `practice-swap-temp`
5. **Strings**: `string-functions`
6. **Time Complexity**: `time-complexity-graph`
7. **Search Algorithms**: `search-linear`, `search-binary`
8. **Sorting Algorithms**: `sort-bubble`, `sort-selection`, `sort-insertion`, `sort-merge`, `sort-quick`

## Adding a New Topic

Create a new file inside `src/topics/` exporting `{ id, title, shortTitle, group, visualType, description, code, autoPlayMs, steps }`, then import and append it to `TOPICS` in `src/topics/index.js`. Both the Tutor dropdown and Student Live View pick it up automatically.
