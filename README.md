# Netflix in React

Progetto settimanale della Settimana 9 del percorso Front-End EPICODE.

Clone della homepage di Netflix in React, con i film recuperati da
[OMDb](https://www.omdbapi.com/).

## Funzionalità

### Richieste dalla traccia

- Interfaccia della home page in componenti React: navbar, barra dei generi, footer
- Tre gallerie — Harry Potter, Avengers, Star Wars — da sei film ciascuna
- Fetch da OMDb al caricamento di ogni galleria

### Extra

- Loader e gestione degli errori per ogni galleria, indipendenti fra loro
- Logo responsive: monogramma sotto i 576px, scritta completa sopra
- Annullamento della richiesta in corso con `AbortController`
- Segnaposto per i film che OMDb restituisce senza locandina
- Ingrandimento del poster al passaggio del mouse
- Modale con le recensioni del film — lettura, inserimento ed eliminazione
- Ricerca per titolo nella navbar: Invio per cercare, campo vuoto per tornare alle gallerie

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

```bash
npm install
npm run dev
```

## Stato

- [x] Setup del progetto
- [x] Layout statico — navbar, barra dei generi, footer
- [x] Tre gallerie con fetch da OMDb, loader e gestione errori
- [x] Modale con le recensioni — lettura, inserimento, eliminazione
- [x] Ricerca per titolo
- [ ] Rifiniture — responsive delle gallerie e anteprima nel README

## Versioni

| Tag | Contenuto |
|---|---|
| `v1.0.0` | traccia completa: tre gallerie con fetch da OMDb, loader e gestione errori |
| `v1.1.0` | modale con le recensioni: lettura, inserimento ed eliminazione |
| `v1.2.0` | ricerca per titolo nella navbar |