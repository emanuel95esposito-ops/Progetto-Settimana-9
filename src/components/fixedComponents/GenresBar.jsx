import { Container, Dropdown } from 'react-bootstrap';
import { BsFillGridFill, BsGrid3X3GapFill } from 'react-icons/bs';

const GenresBar = () => {
	return (
		<Container fluid className='d-flex align-items-center gap-3 py-3'>
			<h1 className='h4 mb-0'>TV Shows</h1>

			<Dropdown>
				<Dropdown.Toggle variant='outline-light' size='sm'>
					Genres
				</Dropdown.Toggle>
				<Dropdown.Menu>
					<Dropdown.Item>Azione</Dropdown.Item>
					<Dropdown.Item>Commedia</Dropdown.Item>
					<Dropdown.Item>Fantasy</Dropdown.Item>
				</Dropdown.Menu>
			</Dropdown>

			<div className='ms-auto d-flex gap-2 fs-5'>
				<BsFillGridFill />
				<BsGrid3X3GapFill />
			</div>
		</Container>
	);
};

export default GenresBar;