import { Container, Form, Nav, Navbar } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';
import { SiNetflix } from 'react-icons/si';
import logoNetflix from '../../assets/img/netflix-logo.svg';

const MyNav = () => {
	return (
		<Navbar expand='lg' variant='dark' className='bg-black'>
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

				<Navbar.Toggle aria-controls='menu-principale' />

				<Navbar.Collapse id='menu-principale'>
					<Nav className='me-auto'>
						<Nav.Link href='#'>Home</Nav.Link>
						<Nav.Link href='#' active>
							TV Shows
						</Nav.Link>
						<Nav.Link href='#'>Movies</Nav.Link>
						<Nav.Link href='#'>Recently Added</Nav.Link>
						<Nav.Link href='#'>My List</Nav.Link>
					</Nav>

					<Form className='d-flex align-items-center gap-3'>
						<Form.Control
							type='search'
							size='sm'
							placeholder='Cerca e premi Invio'
						/>
						<span className='text-white small'>KIDS</span>
						<FaBell className='text-white' />
						<FaUser className='text-white' />
					</Form>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNav;
