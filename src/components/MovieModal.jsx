import { Modal } from 'react-bootstrap';
import CommentArea from './CommentArea.jsx';
import MovieDetails from './MovieDetails.jsx';
import MovieTrailer from './MovieTrailer.jsx';

// la stessa modale serve alle card della galleria e al bottone dell'hero
const MovieModal = ({ movieId, title, year, show, onHide }) => {
	return (
		<Modal
			show={show}
			onHide={onHide}
			size='lg'
			contentClassName='bg-dark text-white'
			centered
			scrollable
		>
			<Modal.Header closeButton>
				<Modal.Title className='h5'>{title}</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<MovieTrailer movieId={movieId} title={title} year={year} />
				<MovieDetails movieId={movieId} />
				<hr />
				<CommentArea movieId={movieId} />
			</Modal.Body>
		</Modal>
	);
};

export default MovieModal;
