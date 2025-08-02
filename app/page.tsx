// app/page.tsx

import Link from 'next/link';
import { gql, GraphQLClient } from 'graphql-request';

type Brand = {
  id: string;
  name: string;
  origin?: string;
  image?: string;
};

const graphQLClient = new GraphQLClient('https://graphql-api-brown.vercel.app/api/graphql');

const QUERY = gql`
  query GetBrands {
    findAllBrands {
      id
      name
      origin
      image
    }
  }
`;

export default async function BrandListPage() {
  const data = await graphQLClient.request<{ findAllBrands: Brand[] }>(QUERY);
  const brands = data.findAllBrands;

  return (
    <main className="bg-white min-h-screen">
      <section className="bg-gradient-to-tr from-orange-100 to-orange-300 p-10 rounded-b-3xl shadow-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            Play like a <span className="text-4xl font-bold text-black mb-2">Rock Star!</span>
          </h1>
          <div className="mt-6 flex justify-center">
            <img
              src="/images/guitar.png"
              alt="Guitar"
              width={200}
              height={200}
              className="h-52"
            />
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pt-10">
        <div className="flex border-b-2 border-gray-200 mb-8">
          <button className="px-6 py-2 text-orange-500 font-bold border-b-4 border-orange-500">
            Home
          </button>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {brands.map((brand) => (
            <li
              key={brand.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
            >
              <Link href={`/${brand.id}`} className="block p-6 text-center">
                <div className="flex items-center justify-center h-40 mb-4 bg-gray-50 rounded-lg">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="h-20 max-w-full object-contain"
                  />
                </div>
                <p className="text-lg font-semibold text-gray-800">{brand.name}</p>
                {brand.origin && <p className="text-sm text-gray-500">{brand.origin}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
