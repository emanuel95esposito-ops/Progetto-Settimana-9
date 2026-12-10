import { Outlet } from 'react-router';
import GenresBar from './GenresBar.jsx';
import MyFooter from './MyFooter.jsx';
import MyNav from './MyNav.jsx';

// la cornice del sito: barra, generi e footer stanno qui, e Outlet e' il
// buco in mezzo dove il router infila la pagina dell'indirizzo corrente.
// Le pagine che la cornice non la vogliono, come il player, stanno fuori
// da questa rotta invece che dentro
const Layout = ({ utente, onAccedi, onEsci, vista, onVista }) => (
	<>
		<MyNav utente={utente} onAccedi={onAccedi} onEsci={onEsci} />
		<GenresBar vista={vista} onVista={onVista} />
		<Outlet />
		<MyFooter />
	</>
);

export default Layout;