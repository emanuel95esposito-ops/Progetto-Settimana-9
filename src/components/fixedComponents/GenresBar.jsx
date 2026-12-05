import { Button, Container, Dropdown } from 'react-bootstrap';
import { BsFillGridFill, BsGrid3X3GapFill } from 'react-icons/bs';
import { Link, useMatch } from 'react-router-dom';
import { generiTv, trovaGenere } from '../../data/sezioni.js';

const GenresBar = ({ vista, onVista }) => {
	// la barra sta fuori dalle rotte, quindi useParams non vedrebbe niente.
	// useMatch chiede direttamente all'indirizzo se e' una pagina di genere:
	// risponde con i parametri se combacia, con null se siamo altrove
	const corrispondenza = useMatch('/genere/:slug');
	const sezione = trovaGenere(corrispondenza?.params.slug);

	return (
		<Container fluid className='d-flex align-items-center gap-3 py-3'>
			<h1 className='h4 mb-0'>TV Shows</h1>

			<Dropdown>
				<Dropdown.Toggle variant='outline-light' size='sm'>
					{sezione ? sezione.titolo : 'Genres'}
				</Dropdown.Toggle>
				<Dropdown.Menu variant='dark'>
					<Dropdown.Item as={Link} to='/' active={!sezione}>
						Tutti
					</Dropdown.Item>
					<Dropdown.Divider />
					{generiTv.map((genere) => (
						<Dropdown.Item
							as={Link}
							to={`/genere/${genere.slug}`}
							key={genere.slug}
							active={sezione?.slug === genere.slug}
						>
							{genere.titolo}
						</Dropdown.Item>
					))}
				</Dropdown.Menu>
			</Dropdown>

			<div className='ms-auto d-flex gap-2 fs-5'>
				<Button
					variant='link'
					className={`p-0 ${vista === 'larga' ? 'text-white' : 'text-secondary'}`}
					onClick={() => onVista('larga')}
					aria-label='Copertine grandi'
					aria-pressed={vista === 'larga'}
				>
					<BsFillGridFill />
				</Button>

				<Button
					variant='link'
					className={`p-0 ${vista === 'fitta' ? 'text-white' : 'text-secondary'}`}
					onClick={() => onVista('fitta')}
					aria-label='Copertine piccole'
					aria-pressed={vista === 'fitta'}
				>
					<BsGrid3X3GapFill />
				</Button>
			</div>
		</Container>
	);
};

export default GenresBar;
