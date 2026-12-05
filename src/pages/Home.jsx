import Hero from '../components/Hero.jsx';
import MovieGallery from '../components/MovieGallery.jsx';
import { sezioniHome } from '../data/sezioni.js';

// la pagina iniziale: l'hero e le quattro sezioni fisse
const Home = ({ vista, perLaLista }) => (
	<>
		<Hero />
		{sezioniHome.map((sezione) => (
			<MovieGallery
				key={sezione.titolo}
				title={sezione.titolo}
				sezione={sezione}
				vista={vista}
				{...perLaLista}
			/>
		))}
	</>
);

export default Home;
