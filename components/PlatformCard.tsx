'use client';

import { ExternalLink, Clock, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlatformCardProps {
  platform: string;
  price: string;
  deliveryTime: string;
  productLink: string;
  logo: string;
  isBestPrice?: boolean;
  isFastestDelivery?: boolean;
}

export default function PlatformCard({
  platform,
  price,
  deliveryTime,
  productLink,
  logo,
  isBestPrice,
  isFastestDelivery,
}: PlatformCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 relative">
      {isBestPrice && (
        <div className="absolute -top-3 -right-3 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center space-x-1">
          <Tag className="h-4 w-4" />
          <span>Best Price</span>
        </div>
      )}
      {isFastestDelivery && !isBestPrice && (
        <div className="absolute -top-3 -right-3 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center space-x-1">
          <Clock className="h-4 w-4" />
          <span>Fastest</span>
        </div>
      )}

      <div className="flex items-center space-x-4 mb-4">
        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-700">{logo}</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{platform}</h3>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Price:</span>
          <span className="text-2xl font-bold text-green-600">{price}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>Delivery:</span>
          </span>
          <span className="text-gray-900 font-medium">{deliveryTime}</span>
        </div>
      </div>

      <Button
        onClick={() => window.open(productLink, '_blank')}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
      >
        <span>Buy Now</span>
        <ExternalLink className="h-5 w-5" />
      </Button>
    </div>
  );
}
