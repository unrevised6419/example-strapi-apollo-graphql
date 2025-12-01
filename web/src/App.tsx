import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";

const GET_ARTICLES = gql`
	query Articles {
		articles {
			documentId
			title
		}
	}
`;

function App() {
	useQuery(GET_ARTICLES);

	return null;
}

export default App;
