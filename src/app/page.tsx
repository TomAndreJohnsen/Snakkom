import Link from 'next/link';
import { categories } from '@/data/sampleData';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <header className="text-center mb-8 pt-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Hjelp med produkter</h1>
          <p className="text-gray-600">Velg en kategori for å se problemer og løsninger</p>
        </header>

        <div className="space-y-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className="block w-full p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{category.icon}</div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-800 mb-1">
                    {category.name}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <div className="text-blue-500">
                  →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
