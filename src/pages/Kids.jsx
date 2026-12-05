import MovieGallery from '../components/MovieGallery.jsx';
import { sezioneKids } from '../data/sezioni.js';

const Kids = ({ vista, perLaLista }) => (
	<MovieGallery
		title={sezioneKids.titolo}
		sezione={sezioneKids}
		vista={vista}
		{...perLaLista}
	/>
);

export default Kids;
