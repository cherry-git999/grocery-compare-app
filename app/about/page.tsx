import { Target, Users, TrendingUp, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About GroceryCompare
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Making grocery shopping smarter and more affordable for everyone in
            Visakhapatnam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              GroceryCompare was built to help families and individuals in Vizag
              save time and money on their daily grocery shopping. We understand
              that comparing prices across multiple platforms can be
              time-consuming and frustrating.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our platform instantly compares prices across all major grocery
              delivery services, helping you make informed decisions and get the
              best value for your money.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Simply search for any grocery item, and we&apos;ll show you prices
              from Flipkart Grocery, Amazon Fresh, DMart Ready, JioMart,
              Instamart, and Blinkit.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We don&apos;t process payments or store your data. When you find
              the best deal, we redirect you to the platform to complete your
              purchase securely.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Best Prices
            </h3>
            <p className="text-gray-600">
              Find the lowest prices instantly across all platforms
            </p>
          </div>

          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-10 w-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Real-Time Data
            </h3>
            <p className="text-gray-600">
              Always updated prices and availability information
            </p>
          </div>

          <div className="text-center">
            <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-10 w-10 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              User Friendly
            </h3>
            <p className="text-gray-600">
              Simple, clean interface designed for everyone
            </p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-10 w-10 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Local Focus
            </h3>
            <p className="text-gray-600">
              Specifically tailored for Visakhapatnam residents
            </p>
          </div>
        </div>

        <div className="bg-green-50 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Supported Platforms
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            We compare prices across 6 major grocery delivery platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Flipkart Grocery',
              'Amazon Fresh',
              'DMart Ready',
              'JioMart',
              'Instamart',
              'Blinkit',
            ].map((platform) => (
              <div
                key={platform}
                className="bg-white rounded-lg p-4 shadow-sm font-medium text-gray-700"
              >
                {platform}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
