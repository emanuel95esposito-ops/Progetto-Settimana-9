import Hero from '../components/Hero.jsx';
import { sezioniHome } from '../data/sezioni.js';
import Elenco from './Elenco.jsx';

// la pagina iniziale: l'hero e quattro sezioni miste, film e serie insieme
const Home = (props) => (
	<>
		<Hero />
		<Elenco sezioni={sezioniHome} {...props} />
	</>
);

export default Home;
