import { ApolloClient, InMemoryCache } from '@apollo/client';

export const apolloClient = new ApolloClient({
  uri: 'https://graphql-api-brown.vercel.app/api/graphql',
  cache: new InMemoryCache(),
});
