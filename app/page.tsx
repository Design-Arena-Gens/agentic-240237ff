'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [nailColor, setNailColor] = useState('#FF69B4');
  const [outfitColor, setOutfitColor] = useState('#FF69B4');
  const [background, setBackground] = useState('luxury marble');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState('');

  const backgroundOptions = [
    'luxury marble',
    'silk fabric',
    'gold leaf',
    'velvet texture',
    'crystal surface',
    'pearl white',
    'rose gold metallic',
    'black granite',
    'frosted glass',
    'floral arrangement'
  ];

  const generateImages = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description');
      return;
    }

    setLoading(true);
    setError('');
    setImages([]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          nailColor,
          outfitColor,
          background,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate images');
      }

      const data = await response.json();
      setImages(data.images);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Aloha Nails AI Photoshoot Pro
          </h1>
          <p className="text-xl text-gray-600">
            Generate flawless, high-fashion product photography for{' '}
            <a href="https://alohanails.gr" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline">
              alohanails.gr
            </a>
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Photoshoot Description
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Fashion model with elegant pose, professional studio lighting, editorial style..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500 transition-colors resize-none h-24"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nail Polish Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={nailColor}
                    onChange={(e) => {
                      setNailColor(e.target.value);
                      setOutfitColor(e.target.value);
                    }}
                    className="w-16 h-12 rounded cursor-pointer border-2 border-gray-300"
                  />
                  <input
                    type="text"
                    value={nailColor}
                    onChange={(e) => {
                      setNailColor(e.target.value);
                      setOutfitColor(e.target.value);
                    }}
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Outfit color will match automatically</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Outfit Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={outfitColor}
                    readOnly
                    className="w-16 h-12 rounded border-2 border-gray-300 opacity-75 cursor-not-allowed"
                  />
                  <input
                    type="text"
                    value={outfitColor}
                    readOnly
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg bg-gray-50 cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Matches nail polish color</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Background Style
                </label>
                <select
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
                >
                  {backgroundOptions.map((option) => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={generateImages}
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating Professional Photography...
                </span>
              ) : (
                'Generate Photoshoot'
              )}
            </button>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}
          </div>
        </div>

        {images.length > 0 && (
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Generated Images</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {images.map((imageUrl, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square relative overflow-hidden rounded-lg shadow-lg">
                    <Image
                      src={imageUrl}
                      alt={`Generated nail photoshoot ${index + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <a
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                  >
                    <span className="text-white font-bold bg-pink-500 px-4 py-2 rounded-lg">
                      View Full Size
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>All images include the safety text "TPO FREE • HEMA FREE" on a colored circle</p>
          <p className="mt-2">Perfect for social media and advertising campaigns</p>
        </div>
      </div>
    </main>
  );
}
