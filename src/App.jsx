import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import MovieGallery from './components/MovieGallery.jsx';

function App() {

	return (
		<>
			<MyNav />
			<GenresBar />
			<MovieGallery title='Harry Potter' query='harry potter' />
			<MovieGallery title='Avengers' query='avengers' />
			<MovieGallery title='Star Wars' query='star wars' />
			<MyFooter />
		</>
	);
}

export default App;
