# Netflix in React

Progetto settimanale della Settimana 9 del percorso Front-End EPICODE.

Clone della homepage di Netflix in React, con i film recuperati da
[OMDb](https://www.omdbapi.com/).

**[Apri il sito](https://emanuel95esposito-ops.github.io/Progetto-Settimana-9/)**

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
- Navbar responsive: fra 768 e 991px restano in barra solo Home e My List, le altre voci passano in un menu «Altro»; sotto i 768 vanno tutte in quello a scomparsa
- Scheda di dettaglio nella modale: trama, generi, durata, classificazione d'età, voto IMDb, cast e regia
- Trailer a tutto schermo su una pagina sua, preso da TMDB e incorporato da YouTube, con ripiego sulla ricerca YouTube quando manca
- Hero con il titolo di tendenza della settimana: trailer a tutto schermo e scheda completa
- Scheda al passaggio del mouse sulle card: durata, tipo e generi, precaricata con la galleria
- Sezioni per genere vero da TMDB, in italiano, al posto delle tre ricerche fisse
- Menu «Genres» funzionante: undici generi di serie, con ritorno a tutte le sezioni
- «KIDS» apre il catalogo per bambini; campanello e profilo aprono il proprio menu
- Icone social del footer collegate ai profili ufficiali
- Due densita' della griglia, che si adattano alla larghezza: da sei a tre copertine per schermata, o da cinque a due nella vista grande
- Strisce scorrevoli: diciotto titoli per sezione, caricati a gruppi di sei, con frecce e transizione lenta-veloce-lenta
- Conteggio dei risultati sotto la barra di ricerca, al posto del messaggio d'errore quando non si trova nulla
- Icona della scheda del browser con la N di Netflix
- Accesso con email e password: la registrazione chiede nome, conferma della password e una regola propria — otto caratteri, un numero e un carattere speciale
- Nome del profilo accanto all'icona nella barra, con l'email dentro al menu
- «La mia lista»: bottone sulla copertina, elenco salvato sul proprio account e aggiornato in tempo reale
- Messaggi d'errore in italiano per accesso e lista, al posto dei codici di Firebase
- Indirizzi veri con React Router: ogni sezione, la ricerca e la lista hanno il proprio indirizzo, che si ricarica e si condivide, con una pagina dedicata agli indirizzi inesistenti
- Pagine separate per serie e film, con i rispettivi elenchi di generi, e una pagina delle uscite recenti ordinata per data

## Responsive

![La home a quattro larghezze, dal telefono al desktop](docs/responsive.jpg)

Le fasce seguono i breakpoint di Bootstrap. La barra di navigazione cambia forma
due volte — menu a scomparsa, menu «Altro», barra completa — e le copertine
passano da tre a sei per schermata. Con le copertine grandi la scala e' la
stessa spostata di un gradino: da due a cinque.

## Indirizzi

Dalla `v2.0.0` l'applicazione non e' piu' una pagina sola che cambia contenuto:
ogni vista ha il suo indirizzo, il tasto indietro del browser funziona e un
link si puo' copiare e mandare a qualcuno.

| Indirizzo | Cosa mostra |
|---|---|
| `/` | home: hero e quattro sezioni miste, film e serie |
| `/serie` | solo serie, quattro sezioni |
| `/serie/:slug` | una sezione di serie, per esempio `/serie/commedia` |
| `/film` | solo film, quattro sezioni |
| `/film/:slug` | una sezione di film, per esempio `/film/horror` |
| `/novita` | le uscite piu' recenti, film e serie |
| `/cerca?q=titolo` | risultati della ricerca |
| `/kids` | il catalogo per bambini |
| `/lista` | «La mia lista»; senza accesso invita a entrare |
| `/genere/:slug` | indirizzo della `v2.0.0`, tenuto vivo: porta a `/serie/:slug` |
| qualunque altro | pagina non trovata |

Le pagine stanno in `src/pages/` e sono componenti sottili: leggono
l'indirizzo e passano i dati ai componenti che c'erano gia'. `App` non decide
piu' cosa mostrare — resta la cornice, con barra, generi, modale e footer.

La barra sotto la navigazione segue la pagina: cambia il titolo e mostra i
generi delle serie dentro `/serie`, quelli dei film dentro `/film`, e sparisce
dove un genere non vorrebbe dire niente.

La ricerca cambia l'indirizzo a ogni lettera, ma solo la prima aggiunge una
tappa alla cronologia: le altre la sostituiscono, cosi' il tasto indietro
riporta alla pagina da cui si era partiti e non ripercorre la parola a ritroso.

> `BrowserRouter` usa la History API, quindi gli indirizzi sono puliti ma il
> server deve rispondere con `index.html` su ogni percorso. In locale lo fanno
> gia' `npm run dev` e `npm run preview`; per GitHub Pages ci pensa il
> `404.html` descritto sotto.

## Accesso e lista

Tutto il codice dell'accesso sta in `src/auth/`, separato dal resto
dell'applicazione. L'autenticazione e' quella di Firebase, con email e
password; la regola sulla password e' piu' severa di quella del servizio, che
si ferma a sei caratteri, e sta in un posto solo — `controllaPassword`, dentro
`src/auth/auth.js` — da dove il form la mostra e la controlla prima di fare
qualunque chiamata.

«La mia lista» vive su Cloud Firestore: un documento per utente, nella raccolta
`liste`, con l'id uguale all'uid di chi ha fatto l'accesso.

![Il documento della lista nella console di Firestore: la raccolta liste, il documento dell'utente e l'array titoli](docs/firestore.jpg)

Nel documento c'e' un solo campo, `titoli`, e dentro ci sono le card intere,
non i soli identificativi: cinque stringhe per titolo. Cosi' la pagina della
lista si disegna senza chiedere niente a OMDb, e il documento resta piccolo.

Le regole di sicurezza lasciano leggere e scrivere soltanto il documento che
porta il proprio uid:

```
match /liste/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

La lista arriva con `onSnapshot`, quindi si aggiorna da sola: aggiunte e
rimozioni compaiono subito, anche in un'altra scheda del browser aperta sullo
stesso account.

## Stack

- React 19
- Vite 8
- Bootstrap 5.3 + React Bootstrap 2.10
- React Icons 5.7
- Firebase 13 — Authentication e Cloud Firestore
- React Router 8

## Configurazione

L'applicazione usa quattro servizi, tutti con credenziali personali. Copia
`.env.example` in `.env` e compila i valori:

- `VITE_OMDB_KEY` — da `omdbapi.com/apikey.aspx`
- `VITE_API_TOKEN` — token personale, dalla piattaforma EPICODE
- `VITE_TMDB_KEY` — chiave v3 da `themoviedb.org/settings/api`
- le sei `VITE_FIREBASE_*` — dalla console Firebase, in *Project settings →
  Your apps → SDK setup and configuration*

Serve anche un progetto Firebase con **Authentication** attiva nel metodo
*Email/Password* e un database **Cloud Firestore**, con le regole riportate
sopra.

Vite legge `.env` solo all'avvio: dopo averlo modificato, riavvia `npm run dev`.

## Avvio

```bash
npm install
npm run dev
```

## Pubblicazione

Il sito sta su GitHub Pages, all'indirizzo
<https://emanuel95esposito-ops.github.io/Progetto-Settimana-9/>, e si
aggiorna a ogni push su `main` tramite il workflow in
`.github/workflows/deploy.yml`.

Pubblicare un'applicazione a pagina singola dentro una sottocartella richiede
tre accorgimenti, tutti gia' in repository:

- `base` in `vite.config.js` vale `/Progetto-Settimana-9/` quando si compila,
  altrimenti script, stili e immagini punterebbero un livello troppo in alto.
  Il discrimine e' `mode` e non `command`, perche' anche `npm run preview`
  serve il build e deve comportarsi come in rete
- `basename` di `BrowserRouter` legge lo stesso valore da
  `import.meta.env.BASE_URL`, cosi' le rotte sanno dove comincia il sito
- il workflow copia `index.html` in `404.html`: Pages serve file statici e non
  conosce le rotte, quindi aprendo `/film` direttamente risponderebbe con la
  pagina di errore. Dandogli la stessa pagina, l'applicazione parte lo stesso
  e legge l'indirizzo da sola

Le chiavi non stanno nella repository: il workflow le prende dai *Secrets* di
GitHub Actions, con gli stessi nomi del `.env`. Essendo un'applicazione che
gira nel browser, pero', le chiavi finiscono comunque nel codice servito al
pubblico: vanno usate chiavi personali gratuite e revocabili, mai credenziali
che valga la pena proteggere.

## Stato

- [x] Setup del progetto
- [x] Layout statico — navbar, barra dei generi, footer
- [x] Tre gallerie con fetch da OMDb, loader e gestione errori
- [x] Modale con le recensioni — lettura, inserimento, eliminazione
- [x] Ricerca per titolo
- [x] Rifiniture — responsive di gallerie e navbar, anteprima nel README
- [x] Scheda di dettaglio nella modale, trailer su una pagina dedicata
- [x] Hero, scheda sull'hover, sezioni per genere e menu dei generi
- [x] Accesso e lista personale
- [x] Pagine vere con React Router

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
| `v1.8.0` | accesso con Firebase, profilo con nome e «La mia lista» su Firestore |
| `v2.0.0` | React Router: un indirizzo per ogni sezione, ricerca e lista compresa |
| `v2.1.0` | pagine TV Shows, Movies e Recently Added con i loro contenuti |
| `v2.2.0` | sito pubblicato su GitHub Pages a ogni push |
| `v2.3.0` | trailer a tutto schermo, voce di menu attiva evidenziata, componenti tutti a funzione con gli hook |
| `v2.4.0` | riordino interno: due componenti comuni e due hook personalizzati |

## Crediti

- Dati dei film: [OMDb API](https://www.omdbapi.com/)
- Trailer e metadati aggiuntivi: [TMDB](https://www.themoviedb.org/)
- Recensioni: API didattica della piattaforma EPICODE
- Accesso e lista personale: [Firebase](https://firebase.google.com/)

> This product uses the TMDB API but is not endorsed or certified by TMDB.

Progetto didattico senza scopo di lucro. Netflix è un marchio registrato di
Netflix, Inc.: questa è una riproduzione a scopo di esercizio, non affiliata.