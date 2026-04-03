# Elektro-zavady

Mobilně orientovaná PWA hra / simulátor pro elektrikáře zaměřená na hledání závad, diagnostiku a realistický pracovní postup.

## Vize

Cílem je vytvořit technicky uvěřitelnou hru, kde hráč neháda řešení, ale postupuje jako skutečný elektrikář:

- přebírá zakázku,
- čte symptomy,
- kontroluje zapojení,
- provádí měření,
- hledá kořenovou příčinu,
- volí správnou opravu,
- získává hodnocení podle přesnosti a efektivity.

## Hlavní princip

Nejde o arkádu. Jde o diagnostickou logiku, realistické symptomy a pocit skutečné servisní práce.

## MVP obsah

První verze má umět:

- přihlášení uživatele,
- seznam zakázek,
- detail scénáře,
- měřicí body,
- volbu diagnózy,
- návrh opravy,
- vyhodnocení a skóre,
- základní progres hráče.

## Doporučený stack

### Frontend
- React + Vite
- TypeScript
- Tailwind CSS
- PWA
- Zustand

### Backend
- Supabase
- PostgreSQL
- Auth
- Storage pro assety a schémata

## Struktura repozitáře

- `docs/game-design.md` — kompletní návrh hry
- `docs/fault-system.md` — model závad, symptomů a měření
- `docs/supabase-schema.md` — databázový návrh
- `docs/google-ai-studio-prompt.md` — detailní prompt pro Google AI Studio
- `app/` — startovní aplikace

## Design směrem k finální aplikaci

- tmavý technický vzhled,
- servisní panely,
- čisté rozvržení,
- mobil-first,
- jasně oddělené části: symptomy / měření / schéma / závěr.

## Další krok

1. Rozšířit seed scénáře.
2. Připojit Supabase.
3. Doplnit scoring engine.
4. Vytvořit realistické UI měření a závad.
