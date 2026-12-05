import { sezioniSerie } from '../data/sezioni.js';
import Elenco from './Elenco.jsx';

const Serie = (props) => <Elenco sezioni={sezioniSerie} {...props} />;

export default Serie;
