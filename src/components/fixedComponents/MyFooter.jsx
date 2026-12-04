import { Button, Col, Container, Row } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

// le icone social portano ai profili ufficiali Netflix
const social = [
	{ nome: 'Facebook', url: 'https://www.facebook.com/netflix', Icona: FaFacebookF },
	{ nome: 'Instagram', url: 'https://www.instagram.com/netflix', Icona: FaInstagram },
	{ nome: 'Twitter', url: 'https://twitter.com/netflix', Icona: FaTwitter },
	{ nome: 'YouTube', url: 'https://www.youtube.com/netflix', Icona: FaYoutube },
];

const colonne = [
	['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
	['Audio Description', 'Investor Relations', 'Legal Notices'],
	['Help Center', 'Jobs', 'Cookie Preferences'],
	['Gift Cards', 'Terms of Use', 'Corporate Information'],
];

const MyFooter = () => {
	return (
		<footer className='text-secondary py-5'>
			<Container>
				<div className='d-flex gap-4 fs-5 mb-4'>
					{social.map(({ nome, url, Icona }) => (
						<a
							key={nome}
							href={url}
							target='_blank'
							rel='noreferrer'
							className='text-secondary'
							title={`${nome} (si apre in una nuova scheda)`}
						>
							<Icona aria-label={nome} />
						</a>
					))}
				</div>

				<Row className='small'>
					{colonne.map((colonna, indice) => (
						<Col xs={6} md={3} key={indice}>
							<ul className='list-unstyled'>
								{colonna.map((voce) => (
									<li key={voce} className='mb-2'>
										{voce}
									</li>
								))}
							</ul>
						</Col>
					))}
				</Row>

				<Button variant='outline-secondary' size='sm' className='mb-4'>
					Service Code
				</Button>

				<p className='small mb-1'>© 1997-2026 Netflix, Inc.</p>

				<p className='small mb-0'>
					Dati dei film da{' '}
					<a
						href='https://www.omdbapi.com/'
						target='_blank'
						rel='noreferrer'
						className='text-secondary'
					>
						OMDb
					</a>
					. This product uses the TMDB API but is not endorsed or certified by{' '}
					<a
						href='https://www.themoviedb.org/'
						target='_blank'
						rel='noreferrer'
						className='text-secondary'
					>
						TMDB
					</a>
					.
				</p>
			</Container>
		</footer>
	);
};

export default MyFooter;