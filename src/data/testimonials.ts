export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  productPurchased: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'MYG delivered and mounted our 65-inch OLED television in Bengaluru within 36 hours. The white-glove calibration left the living room looking like a private screening studio.',
    author: 'Arjun Menon',
    role: 'Principal Architect',
    city: 'Bengaluru',
    productPurchased: 'Sony Bravia 8 OLED 65-Inch',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Upgrading our kitchen fridge and front-load washer together saved us over ₹28,000, and the installation technician explained every energy-saving cycle clearly.',
    author: 'Meera Krishnan',
    role: 'Operations Director',
    city: 'Kochi',
    productPurchased: 'LG Matte Navy InstaView 655L',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Zero clutter, honest pricing in INR, and genuinely responsive support. My titanium phone and studio headphones arrived sealed with full manufacturer warranty.',
    author: 'Rohan Kulkarni',
    role: 'Product Designer',
    city: 'Mumbai',
    productPurchased: 'MYG Aura One ANC Headphones',
    rating: 5,
  },
];
