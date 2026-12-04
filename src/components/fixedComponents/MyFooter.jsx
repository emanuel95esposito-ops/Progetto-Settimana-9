import { Button, Col, Container, Row } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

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
					<FaFacebookF />
					<FaInstagram />
					<FaTwitter />
					<FaYoutube />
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

				<p className='small mb-0'>© 1997-2026 Netflix, Inc.</p>
			</Container>
		</footer>
	);
};

export default MyFooter;