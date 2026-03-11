// TypeScript types for product platform structure
export interface PlatformProduct {
  platform: string;
  price: number;
  delivery: string;
  link: string;
}

export interface ProductData {
  [key: string]: PlatformProduct[];
}

// Grocery product dataset
export const products: ProductData = {
  milk: [
    {
      platform: "Amazon Fresh",
      price: 60,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=milk"
    },
    {
      platform: "Flipkart Grocery",
      price: 58,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=milk"
    },
    {
      platform: "DMart Ready",
      price: 56,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=milk"
    },
    {
      platform: "JioMart",
      price: 55,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/milk"
    },
    {
      platform: "Instamart",
      price: 62,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=milk"
    },
    {
      platform: "Blinkit",
      price: 61,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=milk"
    }
  ],
  eggs: [
    {
      platform: "Amazon Fresh",
      price: 90,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=eggs"
    },
    {
      platform: "Flipkart Grocery",
      price: 88,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=eggs"
    },
    {
      platform: "DMart Ready",
      price: 85,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=eggs"
    },
    {
      platform: "JioMart",
      price: 87,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/eggs"
    },
    {
      platform: "Instamart",
      price: 92,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=eggs"
    },
    {
      platform: "Blinkit",
      price: 91,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=eggs"
    }
  ],
  bread: [
    {
      platform: "Amazon Fresh",
      price: 45,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=bread"
    },
    {
      platform: "Flipkart Grocery",
      price: 42,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=bread"
    },
    {
      platform: "DMart Ready",
      price: 40,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=bread"
    },
    {
      platform: "JioMart",
      price: 43,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/bread"
    },
    {
      platform: "Instamart",
      price: 48,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=bread"
    },
    {
      platform: "Blinkit",
      price: 47,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=bread"
    }
  ],
  rice: [
    {
      platform: "Amazon Fresh",
      price: 250,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=rice+5kg"
    },
    {
      platform: "Flipkart Grocery",
      price: 245,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=rice+5kg"
    },
    {
      platform: "DMart Ready",
      price: 240,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=rice"
    },
    {
      platform: "JioMart",
      price: 238,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/rice"
    },
    {
      platform: "Instamart",
      price: 255,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=rice"
    },
    {
      platform: "Blinkit",
      price: 252,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=rice"
    }
  ],
  atta: [
    {
      platform: "Amazon Fresh",
      price: 280,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=atta+5kg"
    },
    {
      platform: "Flipkart Grocery",
      price: 275,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=atta+5kg"
    },
    {
      platform: "DMart Ready",
      price: 270,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=atta"
    },
    {
      platform: "JioMart",
      price: 268,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/atta"
    },
    {
      platform: "Instamart",
      price: 285,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=atta"
    },
    {
      platform: "Blinkit",
      price: 282,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=atta"
    }
  ],
  sugar: [
    {
      platform: "Amazon Fresh",
      price: 55,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=sugar+1kg"
    },
    {
      platform: "Flipkart Grocery",
      price: 52,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=sugar"
    },
    {
      platform: "DMart Ready",
      price: 50,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=sugar"
    },
    {
      platform: "JioMart",
      price: 51,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/sugar"
    },
    {
      platform: "Instamart",
      price: 58,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=sugar"
    },
    {
      platform: "Blinkit",
      price: 56,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=sugar"
    }
  ],
  salt: [
    {
      platform: "Amazon Fresh",
      price: 25,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=salt+1kg"
    },
    {
      platform: "Flipkart Grocery",
      price: 22,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=salt"
    },
    {
      platform: "DMart Ready",
      price: 20,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=salt"
    },
    {
      platform: "JioMart",
      price: 21,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/salt"
    },
    {
      platform: "Instamart",
      price: 26,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=salt"
    },
    {
      platform: "Blinkit",
      price: 25,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=salt"
    }
  ],
  tomato: [
    {
      platform: "Amazon Fresh",
      price: 40,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=tomato"
    },
    {
      platform: "Flipkart Grocery",
      price: 38,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=tomato"
    },
    {
      platform: "DMart Ready",
      price: 35,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=tomato"
    },
    {
      platform: "JioMart",
      price: 36,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/tomato"
    },
    {
      platform: "Instamart",
      price: 42,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=tomato"
    },
    {
      platform: "Blinkit",
      price: 41,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=tomato"
    }
  ],
  onion: [
    {
      platform: "Amazon Fresh",
      price: 35,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=onion"
    },
    {
      platform: "Flipkart Grocery",
      price: 32,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=onion"
    },
    {
      platform: "DMart Ready",
      price: 30,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=onion"
    },
    {
      platform: "JioMart",
      price: 31,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/onion"
    },
    {
      platform: "Instamart",
      price: 37,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=onion"
    },
    {
      platform: "Blinkit",
      price: 36,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=onion"
    }
  ],
  oil: [
    {
      platform: "Amazon Fresh",
      price: 180,
      delivery: "1-2 days",
      link: "https://www.amazon.in/s?k=cooking+oil"
    },
    {
      platform: "Flipkart Grocery",
      price: 175,
      delivery: "2-3 days",
      link: "https://www.flipkart.com/search?q=cooking+oil"
    },
    {
      platform: "DMart Ready",
      price: 170,
      delivery: "Same day",
      link: "https://www.dmart.in/search?q=oil"
    },
    {
      platform: "JioMart",
      price: 172,
      delivery: "1-2 days",
      link: "https://www.jiomart.com/search/oil"
    },
    {
      platform: "Instamart",
      price: 185,
      delivery: "10-30 mins",
      link: "https://www.swiggy.com/instamart/search?custom_back=true&query=cooking+oil"
    },
    {
      platform: "Blinkit",
      price: 182,
      delivery: "10-20 mins",
      link: "https://blinkit.com/s/?q=cooking+oil"
    }
  ]
};
