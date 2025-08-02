'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery, gql } from '@apollo/client';
import clsx from 'clsx';

const GET_MODEL_DETAILS = gql`
  query GetModelDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

export default function GuitarDetailsPage() {
  const { brandId, modelId } = useParams() as { brandId: string; modelId: string };
  const [activeTab, setActiveTab] = useState<'specs' | 'musicians'>('specs');
  const [musicianPage, setMusicianPage] = useState(0);

  const { data, loading, error } = useQuery(GET_MODEL_DETAILS, {
    variables: { brandId, modelId },
  });

  if (loading) return <p className="text-center mt-10">Loading guitar...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">Error: {error.message}</p>;

  const guitar = data?.findUniqueModel;
  if (!guitar) return <p className="text-center mt-10">Guitar not found.</p>;

  const specs = guitar.specs || {};
  const musicians = guitar.musicians || [];

  // Pagination logic for musicians (2 per page)
  const pageSize = 2;
  const pageCount = Math.ceil(musicians.length / pageSize);
  const currentMusicians = musicians.slice(musicianPage * pageSize, musicianPage * pageSize + pageSize);

  // Helper to prettify keys like 'bodyWood' -> 'Body Wood'
  const prettifyKey = (key: string) =>
    key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-tr from-orange-100 to-orange-300 p-10 rounded-b-3xl shadow-sm">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-white">{guitar.name}</h1>
          {guitar.description && <p className="mt-2 text-lg text-black">{guitar.description}</p>}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 pt-10">
        {/* Tabs */}
        <div className="flex space-x-4 border-b-2 border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('specs')}
            className={clsx(
              'px-4 py-2 font-semibold',
              activeTab === 'specs'
                ? 'text-orange-500 border-b-4 border-orange-500'
                : 'text-gray-400 hover:text-gray-600'
            )}
          >
            Specifications
          </button>
          <button
            onClick={() => setActiveTab('musicians')}
            className={clsx(
              'px-4 py-2 font-semibold',
              activeTab === 'musicians'
                ? 'text-orange-500 border-b-4 border-orange-500'
                : 'text-gray-400 hover:text-gray-600'
            )}
          >
            Musicians
          </button>
        </div>

        {/* Specs Tab */}
        {activeTab === 'specs' && (
          <div className="space-y-3 text-amber-600">
            {Object.entries(specs).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b pb-2">
                <span className="font-medium">{prettifyKey(key)}</span>
                <span>
                  {typeof value === 'string' || typeof value === 'number'
                    ? value
                    : Array.isArray(value)
                    ? value.join(', ')
                    : 'N/A'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Musicians Tab */}
        {activeTab === 'musicians' && (
          <div>
            <ul className="grid sm:grid-cols-2 gap-6">
              {currentMusicians.map((m: any) => (
                <li
                  key={m.name}
                  className="bg-gray-50 p-4 rounded-xl shadow-sm flex flex-col items-center"
                >
                  {m.musicianImage ? (
                    <img
                      src={m.musicianImage}
                      alt={m.name}
                      className="h-32 w-32 object-cover rounded-full mb-2"
                    />
                  ) : (
                    <div className="h-32 w-32 flex items-center justify-center bg-orange-400 rounded-full mb-2 text-white font-bold text-3xl">
                      {m.name
                        .split(' ')
                        .map((n: string) => n[0])
                        .join('')
                        .toUpperCase()}
                    </div>
                  )}
                  <p className="text-center text-amber-600 font-medium">{m.name}</p>
                </li>
              ))}
            </ul>

            {/* Pagination dots */}
            {pageCount > 1 && (
              <div className="flex justify-center space-x-3 mt-6">
                {Array.from({ length: pageCount }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setMusicianPage(i)}
                    className={clsx(
                      'w-4 h-4 rounded-full transition-colors',
                      i === musicianPage ? 'bg-orange-500' : 'bg-gray-300 hover:bg-orange-400'
                    )}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
