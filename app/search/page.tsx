'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PlatformCard from '@/components/PlatformCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import SearchBar from '@/components/SearchBar';
import { PackageX } from 'lucide-react';

interface PlatformData {
  platform: string;
  price: string;
  deliveryTime: string;
  productLink: string;
  logo: string;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState<PlatformData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      fetchResults(query);
    }
  }, [query]);

  const fetchResults = async (searchQuery: string) => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(searchQuery)}`
      );

      if (response.ok) {
        const data = await response.json();
        setResults(data.results || []);
      } else {
        setResults(getMockData());
      }
    } catch (error) {
      setResults(getMockData());
    } finally {
      setLoading(false);
    }
  };

  const getMockData = (): PlatformData[] => {
    return [
      {
        platform: 'Flipkart Grocery',
        price: '₹299',
        deliveryTime: '2-3 hours',
        productLink: 'https://www.flipkart.com',
        logo: '🛒',
      },
      {
        platform: 'Amazon Fresh',
        price: '₹285',
        deliveryTime: '1-2 hours',
        productLink: 'https://www.amazon.in',
        logo: '📦',
      },
      {
        platform: 'DMart Ready',
        price: '₹275',
        deliveryTime: '3-4 hours',
        productLink: 'https://www.dmart.in',
        logo: '🏪',
      },
      {
        platform: 'JioMart',
        price: '₹289',
        deliveryTime: '2-3 hours',
        productLink: 'https://www.jiomart.com',
        logo: '🏬',
      },
      {
        platform: 'Instamart',
        price: '₹295',
        deliveryTime: '30-45 mins',
        productLink: 'https://www.swiggy.com',
        logo: '⚡',
      },
      {
        platform: 'Blinkit',
        price: '₹279',
        deliveryTime: '15-25 mins',
        productLink: 'https://www.blinkit.com',
        logo: '🚀',
      },
    ];
  };

  const getBestPrice = () => {
    if (results.length === 0) return null;
    return results.reduce((min, current) => {
      const minPrice = parseFloat(min.price.replace('₹', '').replace(',', ''));
      const currentPrice = parseFloat(
        current.price.replace('₹', '').replace(',', '')
      );
      return currentPrice < minPrice ? current : min;
    });
  };

  const getFastestDelivery = () => {
    if (results.length === 0) return null;
    return results.reduce((fastest, current) => {
      const fastestTime = parseDeliveryTime(fastest.deliveryTime);
      const currentTime = parseDeliveryTime(current.deliveryTime);
      return currentTime < fastestTime ? current : fastest;
    });
  };

  const parseDeliveryTime = (time: string): number => {
    const matches = time.match(/\d+/);
    return matches ? parseInt(matches[0]) : 999;
  };

  const bestPrice = getBestPrice();
  const fastestDelivery = getFastestDelivery();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b shadow-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {query && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Search Results for &quot;{query}&quot;
            </h1>
            <p className="text-gray-600">
              Comparing prices across {results.length} platforms
            </p>
          </div>
        )}

        {loading ? (
          <LoadingSpinner />
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result, index) => (
              <PlatformCard
                key={index}
                platform={result.platform}
                price={result.price}
                deliveryTime={result.deliveryTime}
                productLink={result.productLink}
                logo={result.logo}
                isBestPrice={bestPrice?.platform === result.platform}
                isFastestDelivery={
                  fastestDelivery?.platform === result.platform &&
                  bestPrice?.platform !== result.platform
                }
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <PackageX className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No Results Found
            </h2>
            <p className="text-gray-600">
              Try searching for another product or check your spelling
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SearchResults />
    </Suspense>
  );
}
