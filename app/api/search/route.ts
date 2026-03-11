import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

// Platform logo mapping
const platformLogos: { [key: string]: string } = {
  'Flipkart Grocery': '🛒',
  'Amazon Fresh': '📦',
  'DMart Ready': '🏪',
  'JioMart': '🏬',
  'Instamart': '⚡',
  'Blinkit': '🚀',
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json(
      { error: 'Query parameter is required' },
      { status: 400 }
    );
  }

  // Normalize query for matching (lowercase, handle variations)
  const normalizedQuery = query.toLowerCase().trim();
  
  // Search for product in dataset
  let productData = products[normalizedQuery];
  
  // If not found, try common variations
  if (!productData) {
    // Handle common search variations
    const variations: { [key: string]: string } = {
      'cooking oil': 'oil',
      'cookingoil': 'oil',
      '5kg atta': 'atta',
      'atta 5kg': 'atta',
      'wheat flour': 'atta',
    };
    
    const variation = variations[normalizedQuery];
    if (variation) {
      productData = products[variation];
    }
  }
  
  // If product found, transform data to match frontend format
  if (productData) {
    const results = productData.map(item => ({
      platform: item.platform,
      price: `₹${item.price}`,
      deliveryTime: item.delivery,
      productLink: item.link,
      logo: platformLogos[item.platform] || '🛍️',
    }));
    
    return NextResponse.json({ results });
  }
  
  // If no product found, return empty results
  return NextResponse.json({ 
    results: [],
    message: 'No results found for this product' 
  });
}
