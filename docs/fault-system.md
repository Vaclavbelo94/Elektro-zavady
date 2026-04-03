# Fault System

## Datový model závady

Každý scénář obsahuje:
- obvod,
- symptomy,
- měřicí body,
- skutečnou příčinu,
- seznam možných chybných diagnóz,
- správnou opravu.

## Entita fault

- `id`
- `title`
- `category`
- `difficulty`
- `description`
- `root_cause`
- `repair_action`
- `safety_notes`

## Entita measurement_point

- `id`
- `fault_id`
- `label`
- `expected_voltage`
- `expected_resistance`
- `expected_continuity`
- `state_notes`

## Příklad logiky

### Závada
Přerušený nulový vodič za svorkou.

### Symptomy
- světlo nefunguje,
- fáze je přítomná,
- jistič nevypadl,
- mezi L a PE naměříš napětí,
- mezi L a N je výsledek nestabilní nebo nulový podle stavu.

### Správná diagnóza
Přerušený N vodič.

### Chybné diagnózy
- vadná žárovka,
- vadný vypínač,
- bez napětí na přívodu.

## Důležité pravidlo

Symptomy musí být fyzikálně a logicky konzistentní. Hra nesmí generovat nesmyslné kombinace měření.

## Budoucí rozšíření

- více závad v jednom scénáři,
- náhodné drobné odchylky měření,
- opotřebení komponent,
- vliv zátěže na chování obvodu.
