'use client';

import { useState } from 'react';
import { CardModal } from '@/components/card-modal';

const cards = [
  { id: 1, title: 'Card 1', description: 'This is  card 1' },
  { id: 2, title: 'Card 2', description: 'This is  card 2' },
  { id: 3, title: 'Card 3', description: 'This is  card 3' },
  { id: 4, title: 'Card 4', description: 'This is  card 4' },
  { id: 5, title: 'Card 5', description: 'This is  card 5' },
  { id: 6, title: 'Card 6', description: 'This is card 6' },
];

export default function Page() {
  const [selectedCard, setSelectedCard] = useState<typeof cards[0] | null>(null);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Card Port
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="text-left"
            >
              <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer flex items-center justify-center p-6">
                <div className="text-center">
                  <p className="text-5xl font-bold text-slate-600 mb-2">
                    {card.id}
                  </p>
                  <p className="text-slate-600 font-medium">{card.title}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </main>
  );
}
