// queries.ts
import { gql } from '@apollo/client';

export const GET_BRANDS = gql`
  query GetBrands {
    findAllBrands {
      id
      name
      image
    }
  }
`;
export const GET_MODEL_DETAILS = gql`
  query GetModelDetails($id: ID!) {
    findUniqueModel(id: $id) {
      id
      name
      description
      specs {
        key
        value
      }
      musicians {
        id
        name
        image
      }
    }
  }
`;

export const GET_MODELS_BY_BRAND = gql`
  query GetModels($brand: String!) {
    models(brand: $brand) {
      id
      name
    }
  }
`;
