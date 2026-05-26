# CodeVibe

CodeVibe is a futuristic full-stack visual coding platform. It is designed to make coding feel like a live simulator: users write code, press run, and watch loops, arrays, variables, stack frames, mentor hints, and output move together.

## MVP Features

- Premium Next.js interface with Tailwind CSS and Framer Motion
- GSAP-powered cinematic hero motion and floating code particles
- Monaco-powered problem editor
- Visual execution panel with play, pause, next step, previous step, reset, and speed controls
- Array traversal animation with glowing active indexes
- Variable tracker, memory cells, queue preview, execution timeline, and call stack visualization
- Zustand execution store and React Query execution mutations
- AI-style mentor routing for Groq, Qwen/OpenRouter, NVIDIA, HF, Google Studio, and local fallback
- Express backend API with Judge0-ready execution and Socket.io Code Cinema streaming
- Floating AI companion avatar with emotion states, typing animation, and browser voice narration
- Multiplayer room dock with live presence/cursor/voice-ready socket events
- AI bug prediction before execution
- Smart learning dashboard with weak topics, roadmap, recommendations, and heatmaps
- Replay/export studio for execution histories
- Interactive DSA playground for arrays, stacks, trees, and graphs
- Story mode, interview mode, social feed, and CPU/RAM simulation panels
- Local visual simulator fallback when Judge0 credentials are not configured
- Supabase client placeholder for auth/profile persistence
- Homepage, login/signup shell, and interactive problem page

## Tech Stack

- Frontend: Next.js, React, Tailwind CSS, Framer Motion, GSAP, Monaco Editor, Zustand, React Query, shadcn-style UI primitives
- Backend: Node.js, Express.js, Socket.io
- Database-ready: Supabase or PostgreSQL
- Code execution-ready: Judge0 API

## Project Structure

```text
CodeVibe/
  client/
    app/
      login/
      problems/array-pulse/
    components/
      dashboard/
      editor/
      ui/
      visualization/
      providers/
    ai/
    animations/
    hooks/
    lib/
    services/
    store/
    visualization-engine/
    websocket/
  server/
    src/
      ai/
      middleware/
      routes/
      services/
      websocket/
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create environment files:

```bash
cp .env.example .env
cp .env.example client/.env.local
```

3. Start both apps:

```bash
npm run dev
```

4. Open:

```text
http://localhost:3000
```

The API runs on:

```text
http://localhost:4000
```

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_WS_URL=http://localhost:4000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

PORT=4000
CLIENT_ORIGIN=http://localhost:3000
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=
JUDGE0_API_HOST=judge0-ce.p.rapidapi.com
DATABASE_URL=
GROQ_API_KEY=
OPENROUTER_API_KEY=
QWEN_API_KEY=
NVIDIA_API_KEY=
HF_API_KEY=
GOOGLE_STUDIO_API_KEY=
GITHUB_API_KEY=
FLUX_API_KEY=
SEEDREAM_API_KEY=
RIVERFLOW_API_KEY=
```

Judge0 keys are optional for the MVP. Without them, CodeVibe still produces animated execution traces through its built-in simulator.

## Suggested Supabase Tables

```sql
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  xp integer not null default 0,
  streak_count integer not null default 0,
  level integer not null default 1,
  created_at timestamptz not null default now()
);

create table problem_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  problem_slug text not null,
  code text not null,
  status text not null,
  diagnostics jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  badge text not null,
  awarded_at timestamptz not null default now()
);
```

## API

`POST /api/run`

```json
{
  "language": "javascript",
  "code": "function countSignals(nums) { return nums.length; }"
}
```

Returns Judge0 output when configured, plus CodeVibe visualization steps and mentor diagnostics.

`POST /api/mentor`

Routes mentor requests through the fastest available provider for the requested mode:

- Groq for instant hints
- Qwen3 Coder or OpenRouter for code reasoning
- NVIDIA/HF for semantic analysis paths
- Local mentor fallback when keys are absent

`POST /api/predict`

Pre-run bug prediction for edge cases, infinite loops, skipped elements, TLE risks, and memory issues.

`GET /api/learning/profile`

Returns weak topics, solving speed, roadmap, recommended problems, and skill heatmap data.

`POST /api/replays`

Creates a replay/share record from an execution timeline. The client can also export replay JSON locally.

## WebSockets

Socket.io listens on the backend origin. Emit:

```text
execution:start
```

The server streams:

```text
execution:step
execution:complete
room:presence
room:cursor
voice:state
```

This powers Code Cinema mode and is ready for real execution snapshots when Judge0 tracing or sandbox instrumentation is added.

## Product Surfaces

- `/` premium homepage with animated code particles
- `/problems/array-pulse` full visual lab with companion, voice, prediction, replay, multiplayer, and CPU/RAM panels
- `/ecosystem` CodeVibe OS dashboard for learning, multiplayer, story, interview, and social systems
- `/playground` interactive DSA playground

## Next Build Targets

- Persist auth, XP, attempts, streaks, and achievements in Supabase
- Add graph traversal, sorting, stack, queue, and recursion visual engines
- Add challenge authoring tools
- Add AI mentor integration for deeper code explanations
- Add WebSocket execution streaming for cinematic real-time traces
