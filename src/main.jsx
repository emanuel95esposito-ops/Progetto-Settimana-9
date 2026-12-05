import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

// BrowserRouter sta fuori da App e avvolge tutto: da qui in giu' qualunque
// componente puo' leggere l'indirizzo e cambiarlo. Usa la History API del
// browser, quindi gli indirizzi sono puliti, senza il cancelletto
createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>,
);
