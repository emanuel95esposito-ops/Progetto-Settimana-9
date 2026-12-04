# Netflix in React

Progetto settimanale della Settimana 9 del percorso Front-End EPICODE.

Clone della homepage di Netflix in React, con i film recuperati da
[OMDb](https://www.omdbapi.com/).

![La home page: navbar, tre gallerie e footer](docs/anteprima.jpg)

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
- Navbar responsive: fra 768 e 991px le voci in eccesso passano in un menu «Altro», sotto i 768 in quello a scomparsa
- Scheda di dettaglio nella modale: trama, generi, durata, classificazione d'età, voto IMDb, cast e regia
- Trailer riprodotto nella modale, preso da TMDB e incorporato da YouTube, con ripiego sulla ricerca YouTube quando manca

## Stack

- React 19
- Vite 8
- Bootstrap 5.3 + React Bootstrap 2.10
- React Icons 5.7

## Configurazione

L'applicazione usa tre API, tutte con credenziali personali. Copia
`.env.example` in `.env` e compila i tre valori:

- `VITE_OMDB_KEY` — da `omdbapi.com/apikey.aspx`
- `VITE_API_TOKEN` — token personale, dalla piattaforma EPICODE
- `VITE_TMDB_KEY` — chiave v3 da `themoviedb.org/settings/api`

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
- [x] Rifiniture — responsive di gallerie e navbar, anteprima nel README

## Versioni

| Tag | Contenuto |
|---|---|
| `v1.0.0` | traccia completa: tre gallerie con fetch da OMDb, loader e gestione errori |
| `v1.1.0` | modale con le recensioni: lettura, inserimento ed eliminazione |
| `v1.2.0` | ricerca per titolo nella navbar |
| `v1.3.0` | rifiniture: tre colonne sui tablet, menu «Altro» nella navbar, anteprima nel README |

## Crediti

- Dati dei film: [OMDb API](https://www.omdbapi.com/)
- Trailer e metadati aggiuntivi: [TMDB](https://www.themoviedb.org/)
- Recensioni: API didattica della piattaforma EPICODE

> This product uses the TMDB API but is not endorsed or certified by TMDB.

Progetto didattico senza scopo di lucro. Netflix è un marchio registrato di
Netflix, Inc.: questa è una riproduzione a scopo di esercizio, non affiliata.