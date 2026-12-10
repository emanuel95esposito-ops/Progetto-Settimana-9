import { Button, Container, Dropdown } from 'react-bootstrap';
import { BsFillGridFill, BsGrid3X3GapFill } from 'react-icons/bs';
import { Link, useLocation, useMatch } from 'react-router';
import { generiFilm, generiTv, trovaPerSlug } from '../../data/sezioni.js';

// il titolone a sinistra dice su che pagina siamo. Prima era 'TV Shows'
// fisso, quando la pagina era una sola
const titoloDellaPagina = (pathname) => {
	if (pathname.startsWith('/serie')) {
		return 'TV Shows';
	}
	if (pathname.startsWith('/film')) {
		return 'Movies';
	}
	if (pathname.startsWith('/novita')) {
		return 'Recently Added';
	}
	if (pathname.startsWith('/kids')) {
		return 'Kids';
	}
	if (pathname.startsWith('/lista')) {
		return 'La mia lista';
	}
	if (pathname.startsWith('/cerca')) {
		return 'Ricerca';
	}
	return pathname === '/' ? 'Home' : '';
};

const GenresBar = ({ vista, onVista }) => {
	const { pathname } = useLocation();
	const titolo = titoloDellaPagina(pathname);

	// i generi dei film e quelli delle serie sono elenchi diversi: il menu
	// mostra quelli della pagina in cui ci si trova, e sparisce dove un
	// genere non vuol dire niente (home, ricerca, lista, bambini)
	const inFilm = pathname.startsWith('/film');
	const elenco = inFilm ? generiFilm : generiTv;
	const base = inFilm ? '/film' : '/serie';
	const mostraGeneri = inFilm || pathname.startsWith('/serie');

	// la barra sta fuori dalle rotte, quindi useParams non vedrebbe niente.
	// useMatch chiede direttamente all'indirizzo se e' una pagina di genere:
	// risponde con i parametri se combacia, con null se siamo altrove
	const corrispondenza = useMatch(`${base}/:slug`);
	const sezione = trovaPerSlug(elenco, corrispondenza?.params.slug);

	return (
		<Container fluid className='d-flex align-items-center gap-3 py-3'>
			{titolo && <h1 className='h4 mb-0'>{titolo}</h1>}

			{mostraGeneri && (
				<Dropdown>
					<Dropdown.Toggle variant='outline-light' size='sm'>
						{sezione ? sezione.titolo : 'Genres'}
					</Dropdown.Toggle>
					<Dropdown.Menu variant='dark'>
						<Dropdown.Item as={Link} to={base} active={!sezione}>
							Tutti
						</Dropdown.Item>
						<Dropdown.Divider />
						{elenco.map((genere) => (
							<Dropdown.Item
								as={Link}
								to={`${base}/${genere.slug}`}
								key={genere.slug}
								active={sezione?.slug === genere.slug}
							>
								{genere.titolo}
							</Dropdown.Item>
						))}
					</Dropdown.Menu>
				</Dropdown>
			)}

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
