# Game Design

## Herní smyčka

1. Hráč přijme zakázku.
2. Zobrazí se symptomy a základní informace o místě zásahu.
3. Hráč provede vizuální kontrolu a měření.
4. Vybere pravděpodobnou závadu.
5. Zvolí postup opravy.
6. Systém vyhodnotí přesnost, bezpečnost a efektivitu.

## Typy misí

### Domovní elektro
- nefunkční zásuvka
- vypadávající jistič
- světlo bliká
- proudový chránič vybavuje

### Průmysl
- motor se netočí
- stykač nespíná
- výpadek jedné fáze
- vadné ovládací napětí

### Speciální závady
- přerušení N vodiče
- záměna vodičů
- přechoďák na spoji
- částečně poškozená izolace
- kombinovaná závada

## Obtížnost

### Tier 1
Jednoduchá jednopříčinná závada.

### Tier 2
Nutnost více měření a vyloučení falešných stop.

### Tier 3
Více symptomů, více bodů měření, možná kombinace závad.

## Hodnocení

Skóre se skládá z:
- správnosti diagnózy,
- bezpečnosti postupu,
- počtu zbytečných kroků,
- času,
- správně zvolené opravy.

## UX obrazovky

### Dashboard
- pokračovat v zakázce
- seznam nových misí
- úroveň hráče
- statistiky úspěšnosti

### Detail zakázky
- název závady
- symptomy
- panel měření
- jednoduché schéma
- seznam možných akcí

### Vyhodnocení
- správná příčina
- kde hráč chyboval
- doporučený správný postup
- body a odměna
