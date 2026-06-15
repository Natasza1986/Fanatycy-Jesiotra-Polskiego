# Portal aukcyjny

Aplikacja internetowa w Node.js + Express + EJS + MongoDB.

## Role

- Klient: przegląda produkty, dodaje do koszyka, usuwa z koszyka, składa zamówienia, dodaje opinie i oceny 1-5.
- Sprzedawca: dodaje, edytuje i usuwa własne produkty, widzi swoje oferty, zamówienia oraz opinie klientów.
- Admin: zarządza użytkownikami, rolami, wszystkimi produktami, zamówieniami i opiniami.

## Bezpieczeństwo

- logowanie i rejestracja,
- hasła hashowane przez `crypto.scryptSync`,
- adres użytkownika i adres dostawy szyfrowane AES-256-CBC,
- sesje/cookies przez `express-session`,
- middleware `requireLogin` oraz `requireRole` blokują dostęp do nieautoryzowanych endpointów.

## Uruchomienie lokalne przez Docker Compose

```bash
docker compose up --build
```

Aplikacja: http://localhost:3010
MongoDB: localhost:27017

Domyślny admin tworzony automatycznie przy pierwszym starcie:
- email: `admin@portal.pl`
- hasło: `admin123`

Przykładowy kupujący:
- email: `mateusz@gmail.com`
- hasło: `mati123`

Przykładowy sprzedawca:
- email: `shop@jesiotr.pl`
- hasło: `haslo123`


Dane admina można zmienić w `.env`: `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`. Rejestracja nie pozwala wybrać roli — nowe konto zawsze jest klientem, a rolę zmienia admin w panelu `/admin`.

## Bez Dockera

```bash
npm install
npm start
```

Wtedy w `.env` ustaw `MONGO_URI=mongodb://localhost:27017`.
