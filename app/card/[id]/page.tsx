'use client';

import Link from 'next/link';

const cardData = [
  { id: 1, title: 'Card 1', description: 'This is card 1' },
  { id: 2, title: 'Card 2', description: 'This is card 2' },
  { id: 3, title: 'Card 3', description: 'This is card 3' },
  { id: 4, title: 'Card 4', description: 'This is card 4' },
  { id: 5, title: 'Card 5', description: 'This is card 5' },
  { id: 6, title: 'Card 6', description: 'This is card 6' },
];

export default function CardPage({ params }: { params: { id: string } }) {
  const card = cardData.find((c) => c.id === parseInt(params.id));

  if (!card) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Card Not Found</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-700 underline">
            Back
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-blue-600 hover:text-blue-700 underline mb-8 inline-block">
          Back
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-32 h-32 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg mx-auto mb-8 flex items-center justify-center">
            <p className="text-6xl font-bold text-slate-600">{card.id}</p>
          </div>

          <h1 className="text-4xl font-bold text-slate-900 text-center mb-4">
            {card.title}
          </h1>

          <p className="text-lg text-slate-600 text-center">{card.description}</p>
        </div>
      </div>
    </main>
  );
}
