const SingleMovie = ({ movie }) => {
	const haLocandina = movie.Poster && movie.Poster !== 'N/A';

	return haLocandina ? (
		<img src={movie.Poster} alt={movie.Title} className='poster w-100' />
	) : (
		<div className='poster w-100 d-flex align-items-center justify-content-center bg-secondary text-center small p-2'>
			{movie.Title}
		</div>
	);
};

export default SingleMovie;