import { Modal, Ratio } from 'react-bootstrap';

// la modale del solo trailer: l'hero ha gia' la chiave del video,
// qui non serve nessuna chiamata di rete
const TrailerModal = ({ videoKey, title, show, onHide }) => {
	return (
		<Modal
			show={show}
			onHide={onHide}
			size='lg'
			contentClassName='bg-dark text-white'
			centered
		>
			<Modal.Header closeButton>
				<Modal.Title className='h6'>Trailer di {title}</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<Ratio aspectRatio='16x9'>
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
						title={`Trailer di ${title}`}
						allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
						allowFullScreen
					></iframe>
				</Ratio>
			</Modal.Body>
		</Modal>
	);
};

export default TrailerModal;
