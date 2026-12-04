import { Button, Container, Dropdown } from 'react-bootstrap';
import { BsFillGridFill, BsGrid3X3GapFill } from 'react-icons/bs';
import { generiTv } from '../../data/sezioni.js';

const GenresBar = ({ sezione, onGenere, vista, onVista }) => {
	return (
		<Container fluid className='d-flex align-items-center gap-3 py-3'>
			<h1 className='h4 mb-0'>TV Shows</h1>

			<Dropdown>
				<Dropdown.Toggle variant='outline-light' size='sm'>
					{sezione ? sezione.titolo : 'Genres'}
				</Dropdown.Toggle>
				<Dropdown.Menu variant='dark'>
					<Dropdown.Item active={!sezione} onClick={() => onGenere(null)}>
						Tutti
					</Dropdown.Item>
					<Dropdown.Divider />
					{generiTv.map((genere) => (
						<Dropdown.Item
							key={genere.genere}
							active={sezione?.genere === genere.genere}
							onClick={() => onGenere(genere)}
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
