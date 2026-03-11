import SearchBar from '@/components/SearchBar';
import PlatformLogos from '@/components/PlatformLogos';
import { Search, TrendingUp, ShoppingBag } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-green-50 to-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Compare Grocery Prices
            <br />
            <span className="text-green-600">Instantly in Vizag</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the best deals on groceries across multiple platforms. Save
            time and money on your daily essentials.
          </p>
        </div>

        <div className="mb-16">
          <SearchBar />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Search</h3>
            <p className="text-gray-600">
              Enter the grocery item you want to buy
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Compare</h3>
            <p className="text-gray-600">
              View prices across all platforms instantly
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Buy</h3>
            <p className="text-gray-600">
              Choose the best deal and buy from your preferred platform
            </p>
          </div>
        </div>
      </section>

      <PlatformLogos />
    </div>
  );
}
