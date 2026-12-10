import { Button, Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import logoNetflix from '../../assets/img/netflix-logo.svg';
import SearchBar from '../SearchBar.jsx';

// 'to' e' l'indirizzo della voce: ora ce l'hanno tutte.
// 'sempreVisibile' dice chi resta nella barra fra 768 e 991px, dove lo
// spazio non basta per cinque voci: le altre passano nel menu «Altro»
const voci = [
	{ testo: 'Home', to: '/', sempreVisibile: true },
	{ testo: 'TV Shows', to: '/serie' },
	{ testo: 'Movies', to: '/film' },
	{ testo: 'Recently Added', to: '/novita' },
	{ testo: 'My List', to: '/lista', sempreVisibile: true },
];

const MyNav = ({ utente, onAccedi, onEsci }) => {
	const navigate = useNavigate();
	const { pathname } = useLocation();

	// la ricerca finisce nell'indirizzo, cosi' il risultato si puo' ricaricare
	// e condividere. La prima ricerca aggiunge una tappa alla cronologia, le
	// lettere successive sostituiscono quella: senza, il tasto indietro
	// ripercorrerebbe la parola a ritroso una lettera per volta; sostituendo
	// sempre, invece, si perderebbe la pagina da cui si e' partiti
	const cerca = (testo) =>
		navigate(testo ? `/cerca?q=${encodeURIComponent(testo)}` : '/', {
			replace: pathname === '/cerca',
		});

	// NavLink al posto di Link: aggiunge da solo la classe 'active' quando
	// l'indirizzo combacia. Per sua natura resta acceso anche sui percorsi
	// figli, quindi 'TV Shows' si illumina anche dentro /serie/commedia.
	// 'end' chiede la corrispondenza esatta e serve solo alla home, che
	// altrimenti sarebbe accesa su ogni pagina
	const propsDellaVoce = (voce) => ({
		as: NavLink,
		to: voce.to,
		end: voce.to === '/',
	});

	return (
		<Navbar expand='md' variant='dark' className='bg-black'>
			<Container fluid>
				<Navbar.Brand as={Link} to='/' className='py-0'>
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
						as={Link}
						to='/kids'
						variant='link'
						className='text-white small p-0 text-decoration-none'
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
					<Nav className='me-auto flex-md-shrink-0 text-nowrap'>
						{voci.map((voce) => (
							<Nav.Link
								key={voce.testo}
								{...propsDellaVoce(voce)}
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
										key={voce.testo}
										{...propsDellaVoce(voce)}
									>
										{voce.testo}
									</NavDropdown.Item>
								))}
						</NavDropdown>
					</Nav>

					<SearchBar onSearch={cerca} />
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
