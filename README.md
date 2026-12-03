# Progetto Settimana 9

Progetto settimanale della Settimana 9 del percorso Front-End EPICODE.

Applicazione React ispirata all'interfaccia di Netflix: gallerie di film
recuperate da OMDb, ricerca per titolo e recensioni in una modale.

## Stack

- React 19
- Vite 8
- Bootstrap 5.3 + React Bootstrap 2.10
- React Icons 5.7

## Configurazione

L'applicazione usa due API, entrambe con credenziali personali. Copia
`.env.example` in `.env` e compila i due valori:

- `VITE_OMDB_KEY` — da `omdbapi.com/apikey.aspx`
- `VITE_API_TOKEN` — token personale, dalla piattaforma EPICODE

Vite legge `.env` solo all'avvio: dopo averlo modificato, riavvia `npm run dev`.

## Avvio

\`\`\`bash
npm install
npm run dev
\`\`\`