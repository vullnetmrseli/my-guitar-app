'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { gql, useQuery } from '@apollo/client';

const GET_BRAND_MODELS = gql`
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

export default function BrandModelsPage() {
  const params = useParams();
  const brandId = params?.brandId as string | undefined;

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const { data, loading, error } = useQuery<{ findUniqueBrand: Brand }>(
    GET_BRAND_MODELS,
    {
      variables: { id: brandId ?? '' },
      skip: !brandId,
    }
  );

  const brand = data?.findUniqueBrand;

  const filteredModels = useMemo(() => {
    if (!brand) return [];
    return brand.models.filter((model) => {
      const matchesName = model.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || model.type === typeFilter;
      return matchesName && matchesType;
    });
  }, [brand, searchTerm, typeFilter]);

  const modelTypes = useMemo(() => {
    return brand?.models ? Array.from(new Set(brand.models.map((m) => m.type))) : [];
  }, [brand]);

  if (!brandId) {
    return <p className="text-center mt-10 text-gray-600">No brand selected.</p>;
  }

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading models...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-600">Error: {error.message}</p>;
  }

  if (!brand) {
    return <p className="text-center mt-10 text-gray-600">Brand not found.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 min-h-screen bg-[#F9FAFB]">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 inline-block border-b-4 border-orange-500 pb-1">
          {brand.name}
        </h1>
        {brand.origin && <p className="text-gray-500 text-lg mt-1">Origin: {brand.origin}</p>}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <input
          type="text"
          placeholder="Search models..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:flex-1 px-4 py-2 rounded-2xl border border-orange-300 shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none bg-white"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="w-full sm:w-48 px-4 py-2 rounded-2xl border border-orange-300 shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none bg-white"
        >
          <option value="All">All Types</option>
          {modelTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {filteredModels.length === 0 ? (
        <p className="text-gray-500 text-center">No models match your search or filter.</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          {filteredModels.map((model) => (
            <li
              key={model.id}
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow hover:shadow-lg transition-all flex flex-col sm:flex-row gap-4"
            >
              {model.image && (
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full sm:w-32 h-24 object-cover rounded-lg border"
                />
              )}
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-800">{model.name}</h2>
                <p className="text-sm inline-block px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full mt-1">
                  {model.type}
                </p>

                {model.description && (
                  <p className="mt-2 text-sm text-gray-600">{model.description}</p>
                )}

                {model.price !== undefined && (
                  <p className="mt-2 font-semibold text-blue-600">${model.price}</p>
                )}

                <Link
                  href={`/${brandId}/${model.id}`}
                  className="mt-3 inline-block text-orange-600 font-medium hover:bg-orange-50 px-2 py-1 rounded transition"
                >
                  View Details →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
