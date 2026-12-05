import { Button, Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import logoNetflix from '../../assets/img/netflix-logo.svg';
import SearchBar from '../SearchBar.jsx';

const voci = [
	{ testo: 'Home', sempreVisibile: true, attiva: true },
	{ testo: 'TV Shows', sempreVisibile: true },
	{ testo: 'Movies', sempreVisibile: true },
	{ testo: 'Recently Added' },
	{ testo: 'My List' },
];

const MyNav = ({
	onSearch,
	onHome,
	onKids,
	onMiaLista,
	utente,
	onAccedi,
	onEsci,
}) => {
	// href='#' lascerebbe un cancelletto nell'indirizzo a ogni click
	const vaiAllaHome = (evento) => {
		evento.preventDefault();
		onHome();
	};

	const vaiAllaLista = (evento) => {
		evento.preventDefault();
		onMiaLista();
	};

	// le due voci vive, nella barra e nel menu «Altro» che le raccoglie
	const azioneDi = (testo) => {
		if (testo === 'Home') {
			return vaiAllaHome;
		}
		if (testo === 'My List') {
			return vaiAllaLista;
		}
		return undefined;
	};

	return (
		<Navbar expand='md' variant='dark' className='bg-black'>
			<Container fluid>
				<Navbar.Brand href='#' className='py-0' onClick={vaiAllaHome}>
					<SiNetflix
						size={30}
						className='netflix-rosso d-sm-none'
						aria-label='Netflix'
					/>
					<img
						src={logoNetflix}
						alt='Netflix'
						height={28}
						className='d-none d-sm-inline'
					/>
				</Navbar.Brand>

				<div className='d-flex align-items-center gap-3 ms-auto ms-md-3 me-2 me-md-0 order-md-last'>
					<Button
						variant='link'
						className='text-white small p-0 text-decoration-none'
						onClick={onKids}
					>
						KIDS
					</Button>

					<NavDropdown
						id='notifiche'
						align='end'
						menuVariant='dark'
						className='icona-nav'
						title={<FaBell className='text-white' aria-label='Notifiche' />}
					>
						<NavDropdown.ItemText className='small text-secondary'>
							Nessuna nuova notifica
						</NavDropdown.ItemText>
					</NavDropdown>

					<NavDropdown
						id='profilo'
						align='end'
						menuVariant='dark'
						className='icona-nav'
						title={
							// con l'accesso fatto il nome sta accanto all'omino, fuori
							// dal menu: si vede senza aprire niente. Sotto i 576px
							// sparisce, perche' la barra non ha spazio per tenerlo
							<span className='d-inline-flex align-items-center gap-2'>
								<FaUser className='text-white' aria-label='Profilo' />
								{utente && (
									<span className='small text-white d-none d-sm-inline'>
										{utente.nome}
									</span>
								)}
							</span>
						}
					>
						{utente ? (
							<>
								<NavDropdown.ItemText className='small text-secondary'>
									{utente.email}
								</NavDropdown.ItemText>
								<NavDropdown.Divider />
								<NavDropdown.Item onClick={onEsci}>Esci</NavDropdown.Item>
							</>
						) : (
							<>
								<NavDropdown.Item onClick={() => onAccedi('accedi')}>
									Accedi
								</NavDropdown.Item>
								<NavDropdown.Item onClick={() => onAccedi('registrati')}>
									Registrati
								</NavDropdown.Item>
							</>
						)}
					</NavDropdown>
				</div>

				<Navbar.Toggle aria-controls='menu-principale' />

				<Navbar.Collapse id='menu-principale'>
					<Nav className='me-auto'>
						{voci.map((voce) => (
							<Nav.Link
								href='#'
								key={voce.testo}
								active={!!voce.attiva}
								onClick={azioneDi(voce.testo)}
								className={
									voce.sempreVisibile ? '' : 'd-block d-md-none d-lg-block'
								}
							>
								{voce.testo}
							</Nav.Link>
						))}

						<NavDropdown
							title='Altro'
							id='altre-voci'
							menuVariant='dark'
							className='d-none d-md-block d-lg-none'
						>
							{voci
								.filter((voce) => !voce.sempreVisibile)
								.map((voce) => (
									<NavDropdown.Item
										href='#'
										key={voce.testo}
										onClick={azioneDi(voce.testo)}
									>
										{voce.testo}
									</NavDropdown.Item>
								))}
						</NavDropdown>
					</Nav>

					<SearchBar onSearch={onSearch} />
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
