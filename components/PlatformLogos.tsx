'use client';

export default function PlatformLogos() {
  const platforms = [
    { name: 'Flipkart Grocery', emoji: '🛒' },
    { name: 'Amazon Fresh', emoji: '📦' },
    { name: 'DMart Ready', emoji: '🏪' },
    { name: 'JioMart', emoji: '🏬' },
    { name: 'Instamart', emoji: '⚡' },
    { name: 'Blinkit', emoji: '🚀' },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-gray-600 text-lg font-semibold mb-8">
          Supported Platforms
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center space-y-2"
            >
              <span className="text-4xl">{platform.emoji}</span>
              <span className="text-sm font-medium text-gray-700 text-center">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
