# Sziricar Autókereskedelmi Kft.

Pécsi autókereskedés weboldala. A nyilvános oldal magyar nyelvű, a készlet és az adminisztráció Supabase-re köthető. Ha a Supabase környezeti változók üresek, az oldal a repóban lévő demó hirdetésekkel fut, az űrlap pedig nem küld el üzenetet.

A demó hirdetések nem a kereskedés valós készletei. Minden ilyen autón látszik: „Demó hirdetés – a valós készlet feltöltés alatt”.

## Stack

- Next.js (App Router), React, TypeScript, Tailwind CSS
- Supabase: Postgres, Auth, Storage
- GSAP és ScrollTrigger
- Playwright

## Telepítés

```bash
npm install
cp .env.example .env.local
npm run dev
```

A fejlesztői cím: `http://localhost:3000`.

## Környezeti változók

| Név | Szerep |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase projekt URL. Üresen a demó mód él. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Nyilvános anon kulcs. Nem a service role. |
| `SUPABASE_SERVICE_ROLE_KEY` | Csak szerveroldali, kiemelt művelethez. Ne kerüljön a böngészőbe, és ne legyen `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | Kanonikus cím a metaadatokhoz, a sitemaphez és a JSON-LD-hez. |

A kitöltött `.env.local` nincs a gitben. A repóban nincs valódi kulcs.

## Cégadatok és elérhetőség

Az ellenőrzött adatok és a szerkeszthető helyőrzők a `src/config/site.ts` fájlban vannak.

- Telefon megjelenítése: `phoneDisplay`. Hívható link csak akkor lesz, ha a `phoneTel` ki van töltve, és a megjelenített számból kikerülnek az `X` karakterek. Addig a link nem tárcsáz.
- E-mail: `email`. A `info@[domain]` forma nem nyit levelezőt.
- Nyitvatartás: `hours`.

## Demó mód

Supabase nélkül:

- a kínálat a `src/data/vehicles.json` nyolc demó autóját mutatja;
- az űrlap ezt írja: „Demó – az üzenet nem lett elküldve”;
- az admin belépés nem érhető el, a felület ezt ki is írja.

Élesítés előtt a demó járműveket vonja vissza vagy törölje, és cserélje a fotókat saját képekre.

## Supabase

1. Hozzon létre egy projektet a Supabase-en.
2. A SQL editorban futtassa a `supabase/migrations/20260321120000_init.sql` fájlt.
3. Futtassa a `supabase/seed.sql` fájlt, ha a demó autókat az adatbázisba is be szeretné tenni. A seed fotói a weboldal `public/images/demo` útvonalára mutatnak.
4. Authentication → Users: hozzon létre egy admin felhasználót e-mail és jelszóval.
5. Másolja ki a felhasználó UUID-ját, majd futtassa:

```sql
insert into public.admin_users (user_id, email)
values ('FELHASZNALO-UUID', 'admin@example.com');
```

Csak az `admin_users` táblában szereplő felhasználó léphet be az `/admin` oldalra. A sor beszúrása a SQL editorból vagy service role kulccsal történik; a felület nem engedi, hogy valaki saját magát adminná tegye.

A táblákon RLS van.

- A látogató csak a közzétett, el nem rejtett járműveket olvassa, és érdeklődést szúrhat be.
- Írás, a teljes készlet, a fotók és az érdeklődések kezelése csak adminnak engedett.
- A `vehicle-images` bucket nyilvánosan olvasható. Feltölteni, módosítani és törölni csak admin tud.

Az adminban felvehető és szerkeszthető minden adatlapmező, az ár, a közzététel, az eladott státusz és az elrejtés. A fotók feltölthetők, sorba rendezhetők és törölhetők. Az érdeklődések státusza: új, kapcsolatfelvétel megtörtént, lezárva. Jegyzet is menthető.

A `npm run seed:sql` újragenerálja a `supabase/seed.sql` fájlt a JSON-ból.

## Build és deploy (Vercel)

```bash
npm run build
npm run start
```

Vercel:

1. Importálja a repót.
2. Állítsa be a fenti környezeti változókat. A `SUPABASE_SERVICE_ROLE_KEY` csak akkor kell, ha később szerveroldali scriptet futtat; a weboldal nem használja a böngészőben.
3. A `NEXT_PUBLIC_SITE_URL` legyen a végleges domain, `https://` előtaggal, perjel nélkül a végén.
4. Deploy.

## Statikus demó

```bash
npm run export:demo
```

A parancs a `out/` mappába tesz egy önálló, szerver nélküli másolatot. A gyökérből szolgálható ki. A demó export a helyi seedet használja, és az űrlap nem küld üzenetet.

## Amit a megrendelőnek még meg kell adnia

- valódi telefonszám
- valódi e-mail-cím és domain
- nyitvatartás
- a valós készlet és a saját fotók
- a jogász által átnézett adatkezelési tájékoztató, impresszum (benne a tárhelyszolgáltató) és süti szöveg

A jogi oldalak most általános minták, és ezt a lapon is jelzik.
