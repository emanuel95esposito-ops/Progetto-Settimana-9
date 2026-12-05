# Netflix in React

Progetto settimanale della Settimana 9 del percorso Front-End EPICODE.

Clone della homepage di Netflix in React, con i film recuperati da
[OMDb](https://www.omdbapi.com/).

![La home page: barra di navigazione, hero e sezioni per genere](docs/anteprima.jpg)

## Funzionalità

### Richieste dalla traccia

- Interfaccia della home page in componenti React: navbar, barra dei generi, footer
- Tre gallerie — Harry Potter, Avengers, Star Wars — da sei film ciascuna
- Fetch da OMDb al caricamento di ogni galleria

> Dalla `v1.5.0` le tre gallerie fisse sono sostituite da sezioni per genere
> prese da TMDB. La versione conforme alla traccia resta il tag `v1.0.0`.

### Extra

- Loader e gestione degli errori per ogni galleria, indipendenti fra loro
- Logo responsive: monogramma sotto i 576px, scritta completa sopra
- Annullamento della richiesta in corso con `AbortController`
- Segnaposto per i film che OMDb restituisce senza locandina, o con una locandina a un indirizzo che non esiste piu'
- Ingrandimento del poster al passaggio del mouse
- Modale con le recensioni del film — lettura, inserimento ed eliminazione
- Ricerca per titolo nella navbar: parte mentre si scrive, con 400ms di attesa fra un tasto e la chiamata; sotto i tre caratteri torna alle sezioni; i risultati si scorrono oltre i primi dieci, chiedendo a OMDb una pagina per volta
- Navbar responsive: fra 768 e 991px le voci in eccesso passano in un menu «Altro», sotto i 768 in quello a scomparsa
- Scheda di dettaglio nella modale: trama, generi, durata, classificazione d'età, voto IMDb, cast e regia
- Trailer riprodotto nella modale, preso da TMDB e incorporato da YouTube, con ripiego sulla ricerca YouTube quando manca
- Hero con il titolo di tendenza della settimana: trailer in una modale e scheda completa
- Scheda al passaggio del mouse sulle card: durata, tipo e generi, precaricata con la galleria
- Sezioni per genere vero da TMDB, in italiano, al posto delle tre ricerche fisse
- Menu «Genres» funzionante: undici generi di serie, con ritorno a tutte le sezioni
- «KIDS» apre il catalogo per bambini; campanello e profilo aprono il proprio menu
- Icone social del footer collegate ai profili ufficiali
- Due densita' della griglia, che si adattano alla larghezza: da sei a tre copertine per schermata, o da cinque a due nella vista grande
- Strisce scorrevoli: diciotto titoli per sezione, caricati a gruppi di sei, con frecce e transizione lenta-veloce-lenta
- Conteggio dei risultati sotto la barra di ricerca, al posto del messaggio d'errore quando non si trova nulla
- Icona della scheda del browser con la N di Netflix

## Responsive

![La home a quattro larghezze, dal telefono al desktop](docs/responsive.jpg)

Le fasce seguono i breakpoint di Bootstrap. La barra di navigazione cambia forma
due volte — menu a scomparsa, menu «Altro», barra completa — e le copertine
passano da tre a sei per schermata. Con le copertine grandi la scala e' la
stessa spostata di un gradino: da due a cinque.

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
- [x] Scheda di dettaglio e trailer nella modale
- [x] Hero, scheda sull'hover, sezioni per genere e menu dei generi
- [ ] Pagine vere con React Router
- [ ] Accesso e lista personale

## Versioni

| Tag | Contenuto |
|---|---|
| `v1.0.0` | traccia completa: tre gallerie con fetch da OMDb, loader e gestione errori |
| `v1.1.0` | modale con le recensioni: lettura, inserimento ed eliminazione |
| `v1.2.0` | ricerca per titolo nella navbar |
| `v1.3.0` | rifiniture: tre colonne sui tablet, menu «Altro» nella navbar, anteprima nel README |
| `v1.4.0` | scheda di dettaglio e trailer nella modale, dati da TMDB |
| `v1.5.0` | hero, scheda sull'hover, sezioni per genere, menu dei generi e icone della barra |
| `v1.6.0` | strisce scorrevoli a gruppi di sei, conteggio dei risultati, icona Netflix |
| `v1.7.0` | scorrimento dei risultati oltre la prima pagina, copertine ridimensionate |

## Crediti

- Dati dei film: [OMDb API](https://www.omdbapi.com/)
- Trailer e metadati aggiuntivi: [TMDB](https://www.themoviedb.org/)
- Recensioni: API didattica della piattaforma EPICODE

> This product uses the TMDB API but is not endorsed or certified by TMDB.

Progetto didattico senza scopo di lucro. Netflix è un marchio registrato di
Netflix, Inc.: questa è una riproduzione a scopo di esercizio, non affiliata.