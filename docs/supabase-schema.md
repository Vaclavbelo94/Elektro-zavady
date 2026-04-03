# Supabase Schema

## Tables

### profiles
- `id uuid primary key` — odkaz na auth user
- `nickname text`
- `xp integer default 0`
- `level integer default 1`
- `created_at timestamptz default now()`

### scenarios
- `id uuid primary key`
- `slug text unique`
- `title text`
- `category text`
- `difficulty integer`
- `description text`
- `root_cause text`
- `repair_action text`
- `safety_notes text`
- `is_active boolean default true`
- `created_at timestamptz default now()`

### scenario_symptoms
- `id uuid primary key`
- `scenario_id uuid references scenarios(id)`
- `symptom_text text`
- `sort_order integer`

### measurement_points
- `id uuid primary key`
- `scenario_id uuid references scenarios(id)`
- `label text`
- `point_key text`
- `expected_voltage text`
- `expected_resistance text`
- `expected_continuity text`
- `notes text`

### diagnosis_options
- `id uuid primary key`
- `scenario_id uuid references scenarios(id)`
- `label text`
- `is_correct boolean default false`

### repair_steps
- `id uuid primary key`
- `scenario_id uuid references scenarios(id)`
- `step_text text`
- `is_required boolean default true`
- `sort_order integer`

### play_sessions
- `id uuid primary key`
- `user_id uuid references profiles(id)`
- `scenario_id uuid references scenarios(id)`
- `status text`
- `score integer default 0`
- `started_at timestamptz default now()`
- `finished_at timestamptz`

### player_actions
- `id uuid primary key`
- `session_id uuid references play_sessions(id)`
- `action_type text`
- `payload jsonb`
- `created_at timestamptz default now()`

## RLS

- uživatel vidí své `profiles`, `play_sessions`, `player_actions`
- scénáře mohou být veřejně čitelné
- admin seed a editor se řeší později

## Seed doporučení

První seed by měl obsahovat alespoň 3 scénáře:
1. Přerušený N vodič ve světelném okruhu.
2. Vadná zásuvka kvůli uvolněné svorce.
3. Stykač nespíná kvůli chybějícímu ovládacímu napětí.
