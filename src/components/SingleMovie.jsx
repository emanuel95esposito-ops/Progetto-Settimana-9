import { Component } from 'react';
import { Modal } from 'react-bootstrap';
import CommentArea from './CommentArea.jsx';
import MovieDetails from './MovieDetails.jsx';
import MovieTrailer from './MovieTrailer.jsx';

class SingleMovie extends Component {
	state = {
		selected: false,
	};

	apri = () => this.setState({ selected: true });
	chiudi = () => this.setState({ selected: false });

	render() {
		const { movie } = this.props;
		const { selected } = this.state;
		const haLocandina = movie.Poster && movie.Poster !== 'N/A';

		return (
			<>
				{haLocandina ? (
					<img
						src={movie.Poster}
						alt={movie.Title}
						className='poster w-100'
						onClick={this.apri}
					/>
				) : (
					<div
						className='poster w-100 d-flex align-items-center justify-content-center bg-secondary text-center small p-2'
						onClick={this.apri}
					>
						{movie.Title}
					</div>
				)}

				<Modal
					show={selected}
					onHide={this.chiudi}
					size='lg'
					contentClassName='bg-dark text-white'
					centered
					scrollable
				>
					<Modal.Header closeButton>
						<Modal.Title className='h5'>{movie.Title}</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<MovieTrailer
							movieId={movie.imdbID}
							title={movie.Title}
							year={movie.Year}
						/>
						<MovieDetails movieId={movie.imdbID} />
						<hr />
						<CommentArea movieId={movie.imdbID} />
					</Modal.Body>
				</Modal>
			</>
		);
	}
}

export default SingleMovie;
