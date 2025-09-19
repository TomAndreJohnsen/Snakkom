'use client';

import { useState } from 'react';
import Link from 'next/link';
import { categories, sampleProblems } from '@/data/sampleData';
import { Problem } from '@/types';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(cat => cat.id === params.slug);
  const categoryProblems = sampleProblems.filter(problem => problem.categoryId === params.slug);

  const [problems, setProblems] = useState<Problem[]>(categoryProblems);
  const [showForm, setShowForm] = useState(false);
  const [newProblemTitle, setNewProblemTitle] = useState('');
  const [newProblemDescription, setNewProblemDescription] = useState('');

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto pt-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Kategori ikke funnet</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            ← Tilbake til forsiden
          </Link>
        </div>
      </div>
    );
  }

  const handleAddProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProblemTitle.trim() || !newProblemDescription.trim()) return;

    const newProblem: Problem = {
      id: Date.now().toString(),
      categoryId: params.slug,
      title: newProblemTitle,
      description: newProblemDescription,
      createdAt: new Date(),
    };

    setProblems([newProblem, ...problems]);
    setNewProblemTitle('');
    setNewProblemDescription('');
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <header className="pt-4 mb-6">
          <Link href="/" className="text-blue-600 hover:underline text-sm mb-4 inline-block">
            ← Tilbake til kategorier
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-3xl">{category.icon}</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{category.name}</h1>
              <p className="text-gray-600 text-sm">{category.description}</p>
            </div>
          </div>
        </header>

        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {showForm ? 'Avbryt' : '+ Legg til nytt problem'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddProblem} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Tittel på problemet
              </label>
              <input
                type="text"
                id="title"
                value={newProblemTitle}
                onChange={(e) => setNewProblemTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Beskriv problemet kort..."
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Beskrivelse
              </label>
              <textarea
                id="description"
                value={newProblemDescription}
                onChange={(e) => setNewProblemDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Beskriv problemet mer detaljert..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
            >
              Legg til problem
            </button>
          </form>
        )}

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Problemer ({problems.length})
          </h2>

          {problems.length === 0 ? (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <p className="text-gray-500">Ingen problemer lagt til ennå.</p>
              <p className="text-gray-500 text-sm mt-1">Vær den første til å legge til et problem!</p>
            </div>
          ) : (
            problems.map((problem) => (
              <div key={problem.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-2">{problem.title}</h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{problem.description}</p>

                {problem.solutions && problem.solutions.length > 0 && (
                  <div className="bg-green-50 p-3 rounded-md">
                    <h4 className="text-sm font-medium text-green-800 mb-2">Foreslåtte løsninger:</h4>
                    <ul className="space-y-1">
                      {problem.solutions.map((solution, index) => (
                        <li key={index} className="text-sm text-green-700">
                          • {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="text-xs text-gray-400 mt-3">
                  {problem.createdAt.toLocaleDateString('nb-NO')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}