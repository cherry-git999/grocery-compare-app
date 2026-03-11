'use client';

import { ShoppingCart } from 'lucide-react';

export default function Footer() {
  const platforms = [
    'Flipkart Grocery',
    'Amazon Fresh',
    'DMart Ready',
    'JioMart',
    'Instamart',
    'Blinkit',
  ];

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <ShoppingCart className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold">GroceryCompare</span>
            </div>
            <p className="text-gray-400 text-sm">
              Compare grocery prices instantly across multiple platforms in
              Visakhapatnam. Save time and money on your daily essentials.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Supported Platforms</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              {platforms.map((platform) => (
                <li key={platform}>{platform}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">About</h4>
            <p className="text-gray-400 text-sm">
              GroceryCompare helps you find the best prices for groceries across
              popular delivery platforms in Vizag. We don't process payments -
              we simply compare and redirect you to the best deal.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} GroceryCompare. All rights
            reserved. Currently serving Visakhapatnam.
          </p>
        </div>
      </div>
    </footer>
  );
}
