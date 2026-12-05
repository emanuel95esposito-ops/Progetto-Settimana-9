import { sezioniNovita } from '../data/sezioni.js';
import Elenco from './Elenco.jsx';

const Novita = (props) => <Elenco sezioni={sezioniNovita} {...props} />;

export default Novita;
