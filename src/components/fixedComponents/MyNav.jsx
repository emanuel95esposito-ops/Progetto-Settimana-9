import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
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

const MyNav = ({ onSearch }) => {
	return (
		<Navbar expand='md' variant='dark' className='bg-black'>
			<Container fluid>
				<Navbar.Brand href='#' className='py-0'>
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
					<span className='text-white small'>KIDS</span>
					<FaBell className='text-white' />
					<FaUser className='text-white' />
				</div>

				<Navbar.Toggle aria-controls='menu-principale' />

				<Navbar.Collapse id='menu-principale'>
					<Nav className='me-auto'>
						{voci.map((voce) => (
							<Nav.Link
								href='#'
								key={voce.testo}
								active={!!voce.attiva}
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
									<NavDropdown.Item href='#' key={voce.testo}>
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
