import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
	plugins: [react()],

	// in locale il sito sta sulla radice, su GitHub Pages dentro una
	// sottocartella col nome della repo: senza questo, in rete tutti i
	// percorsi di script, stili e immagini puntano un livello troppo in alto.
	// Il discrimine e' 'mode' e non 'command': anche `vite preview` serve il
	// build, e con 'command' lo servirebbe dalla radice, cioe' non come in rete
	base: mode === 'production' ? '/Progetto-Settimana-9/' : '/',
}));
