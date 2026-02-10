'use client';

import { useRouter } from 'next/navigation';

const cardData = [
  { id: 1, title: 'Card 1', description: 'This is card 1' },
  { id: 2, title: 'Card 2', description: 'This is card 2' },
  { id: 3, title: 'Card 3', description: 'This is card 3' },
  { id: 4, title: 'Card 4', description: 'This is card 4' },
  { id: 5, title: 'Card 5', description: 'This is card 5' },
  { id: 6, title: 'Card 6', description: 'This is card 6' },
];

export default function CardModal({ params }: { params: { id: string } }) {
  const router = useRouter();
  const card = cardData.find((c) => c.id === parseInt(params.id));

  if (!card) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div
        className="bg-white rounded-lg shadow-2xl max-w-md w-full animate-in fade-in zoom-in-95 duration-300 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 transition-colors"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Card Content */}
        <div className="p-8">
          <div className="w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg mx-auto mb-6 flex items-center justify-center">
            <p className="text-4xl font-bold text-slate-600">{card.id}</p>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 text-center mb-4">
            {card.title}
          </h2>

          <p className="text-slate-600 text-center mb-6">{card.description}</p>

          <button
            onClick={() => router.back()}
            className="w-full bg-slate-900 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      <div
        className="absolute inset-0 -z-10"
        onClick={() => router.back()}
      />
    </div>
  );
}
