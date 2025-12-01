import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
	link: new HttpLink({ uri: "http://localhost:1337/graphql" }),
	cache: new InMemoryCache({
		// NOTE: Comment this out and the cache is no longer normalized
		dataIdFromObject: (o) => {
			const maybeEntityId = o["documentId"];
			const maybeComponentId = o["id"];
			const id = maybeEntityId ?? maybeComponentId;
			return `${o.__typename}:${id}`;
		},
	}),
});

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ApolloProvider client={client}>
			<App />
		</ApolloProvider>
	</StrictMode>,
);
