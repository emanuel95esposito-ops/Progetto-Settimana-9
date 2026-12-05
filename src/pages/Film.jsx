import { sezioniFilm } from '../data/sezioni.js';
import Elenco from './Elenco.jsx';

const Film = (props) => <Elenco sezioni={sezioniFilm} {...props} />;

export default Film;
