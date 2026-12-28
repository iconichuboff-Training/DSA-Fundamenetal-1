# ClassBoard Live — DSA Core Classroom Visualizer

A mobile-first, real-time web app for teaching Data Structures & Algorithms. Teach on a physical blackboard while students follow animated, step-by-step visuals on their phones — zero audio, video, login, or app installation required.

## Included Curriculum (5 Interactive Topics)

1. **Linked List (`linked-list`)** — Node anatomy, traversal, head insert `O(1)`, tail insert, and deleting a middle node.
2. **Stack & Queue (`stack-queue`)** — Side-by-side **LIFO** vs. **FIFO** (`push`/`pop` vs. `add`/`remove`, `peek`, and real-world uses).
3. **Binary Tree & BST (`tree`)** — Root, parents, leaves, BST rule, searching for `40`, and sorted Inorder traversal.
4. **Dynamic Programming (`dynamic-programming`)** — Overlapping subproblems and bottom-up Fibonacci DP table (`O(2ⁿ)` → `O(n)`).
5. **Practice Question: Coin Change (`practice-coin-change`)** — **Logic-only visual (no code)**: minimum coins from `{1, 3, 4}` to make amount `6`, proving DP (`3 + 3 = 2 coins`) beats Greedy (`4 + 1 + 1 = 3 coins`).

## Key Controls

- **Tutor Password Gate (`/host`)**: Requires password (`Yuva10` by default, or override with `VITE_TUTOR_PASSWORD`).
- **Tutor-Only Topic Controls**: Grouped dropdown + **Prev / Next Topic** buttons + last-step **Next Topic** thumb button.
- **Tutor-Controlled Code Visibility**: Students only see Java code after the tutor taps **Show Code to Students** (Practice Questions are logic-only with no code).
- **Locked vs. Self-Paced Mode**: Students follow the tutor when locked, or replay steps inside the current topic when unlocked.
- **Silent Classroom Feedback**: Students tap **Got It** or **Re-explain** to send live pings to the tutor.

## Setup

### Local Demo Mode (No Keys Needed)
```bash
npm install
npm run dev
```
Open `http://localhost:5173`, start a tutor session, enter **`Yuva10`**, tap **QR → Open** to open a synced student tab.

### Supabase Realtime + Vercel
Set these environment variables in `.env` (local) and in **Vercel → Project Settings → Environment Variables**:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
`vercel.json` is pre-configured for SPA routing (`/`, `/host`, `/live?room=CODE`).
