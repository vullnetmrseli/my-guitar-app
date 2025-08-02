
import { gql, GraphQLClient } from 'graphql-request';
import BrandModelsList from './BrandModelsList';

type Model = {
  id: string;
  name: string;
  type: string;
  image?: string;
  description?: string;
  price?: number;
};

type Brand = {
  id: string;
  name: string;
  origin?: string;
  image?: string;
  models: Model[];
};

const graphQLClient = new GraphQLClient('https://graphql-api-brown.vercel.app/api/graphql');

const QUERY = gql`
  query GetBrandModels($id: ID!) {
    findUniqueBrand(id: $id) {
      id
      name
      origin
      image
      models {
        id
        name
        type
        image
        description
        price
      }
    }
  }
  `;
  
  interface Props {
    params: { brandId: string };
  }
  
  export default async function BrandPage({ params }: Props) {
    const data = await graphQLClient.request<{ findUniqueBrand: Brand }>(QUERY, {
      id: params.brandId,
    });
  console.log('Brand ID param:', params.brandId);

  const brandData = data.findUniqueBrand;

  if (!brandData) {
    return <p>Brand not found.</p>;
  }

  return <BrandModelsList />;
}
