import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

// BrowserRouter sta fuori da App e avvolge tutto: da qui in giu' qualunque
// componente puo' leggere l'indirizzo e cambiarlo. Usa la History API del
// browser, quindi gli indirizzi sono puliti, senza il cancelletto.
// basename e' il pezzo fisso davanti a ogni rotta: vuoto in locale, il nome
// della repo su GitHub Pages. Lo prende da Vite, che sa gia' dove sta il sito
createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter basename={import.meta.env.BASE_URL}>
			<App />
		</BrowserRouter>
	</StrictMode>,
);
