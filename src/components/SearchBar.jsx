import { Component } from 'react';
import { Form } from 'react-bootstrap';

class SearchBar extends Component {
	state = {
		testo: '',
	};

	handleSubmit = (e) => {
		e.preventDefault();
		this.props.onSearch(this.state.testo.trim());
	};

	render() {
		return (
			<Form onSubmit={this.handleSubmit}>
				<Form.Control
					type='search'
					size='sm'
					placeholder='Cerca e premi Invio'
					value={this.state.testo}
					onChange={(e) => this.setState({ testo: e.target.value })}
				/>
			</Form>
		);
	}
}

export default SearchBar;