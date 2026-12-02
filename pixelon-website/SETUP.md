# Pixelon website — spustenie a nasadenie

## Čo je pripravené
- Viacstránkový web: Domov, O mne, ROE Media Team, PROJECT EON, Kontakt.
- Použité tvoje dodané logo.
- Prepínanie tmavého a svetlého režimu.
- Animované častice, modré svetelné prvky a krátky úvodný prechod.
- Administrácia na `/admin.html`.
- Percentá EONu, stav, dátum aktualizácie, opis EONu a úvodný text sa dajú meniť cez Supabase po prihlásení správcu.

## 1. Spustenie lokálne
Nainštaluj Node.js LTS. V priečinku projektu otvor terminál a spusti:

```bash
npm install
npm run dev
```

Vite vypíše lokálnu adresu, zvyčajne http://localhost:5173.

## 2. Nastavenie databázy a administrácie
1. Vytvor projekt v Supabase.
2. V Supabase otvor SQL Editor a spusti celý obsah súboru `supabase-setup.sql`.
3. V Supabase Authentication povoľ Email provider.
4. V Authentication > Users vytvor svoj administrátorský účet.
5. Skopíruj UUID používateľa.
6. V SQL Editor spusti (nahraď UUID svojím skutočným UUID):

```sql
insert into public.admin_users (user_id)
values ('SEM_VLOZ_UUID_ADMINA');
```

7. Skopíruj Project URL a anon/public key zo Supabase Project Settings > API.
8. Vytvor súbor `.env` podľa `.env.example` a doplň hodnoty:

```env
VITE_SUPABASE_URL=https://...supabase.co
VITE_SUPABASE_ANON_KEY=...
```

Anon/public key je určený pre klientsku aplikáciu; bezpečnosť zmien zabezpečujú Supabase RLS pravidlá. Nikdy nedávaj do webu `service_role` key.

## 3. Nasadenie na Netlify
1. Nahraj celý projekt do nového GitHub repozitára.
2. V Netlify vyber Add new site > Import an existing project a pripoj repozitár.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. V Netlify Site configuration > Environment variables pridaj:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Spusti nový deploy.

## 4. Administrácia
Po nasadení otvor `https://TVOJ-WEB.netlify.app/admin.html`.
Prihlás sa e-mailom a heslom účtu, ktorý si vytvoril v Supabase a ktorého UUID si vložil do `admin_users`.
Nastavenia sa ukladajú do databázy a verejný web ich načíta pri otvorení stránky.

## Dôležité poznámky
- Zatiaľ je nastavený počiatočný údaj 13 %. Je to ručne nastavovaný orientačný ukazovateľ, nie automaticky meraná miera dokončenia.
- EON je na webe opísaný ako projekt vo vývoji; medicína, matematika, fyzika a chémia sú prezentované ako dlhodobé ciele, nie ako už overené schopnosti.
- Pred verejným zverejnením zváž, či chceš mať osobný e-mail priamo na stránke. Verejné e-mailové adresy môžu dostávať spam.
- Discord invite a Instagram odkaz sú tie, ktoré si poskytol.
