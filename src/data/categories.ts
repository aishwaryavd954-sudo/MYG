import { CategoryInfo } from '../types/store';
import { studioImages } from './media';

export const categories: CategoryInfo[] = [
  {
    id: 'smartphones',
    name: 'Smartphones',
    shortName: 'Smartphones',
    description: 'Flagship titanium phones, pro camera systems, and 5G performance.',
    image: studioImages.flagshipSmartphone,
  },
  {
    id: 'laptops-computers',
    name: 'Laptops and Computers',
    shortName: 'Laptops',
    description: 'Ultra-thin creator notebooks, studio workstations, and crisp displays.',
    image: studioImages.proLaptop,
  },
  {
    id: 'televisions',
    name: 'Televisions',
    shortName: 'Televisions',
    description: 'Frameless OLED and Mini-LED cinema screens calibrated for living spaces.',
    image: studioImages.oledTv,
  },
  {
    id: 'refrigerators',
    name: 'Refrigerators',
    shortName: 'Refrigerators',
    description: 'Multi-door inverter cooling engineered for silent precision.',
    image: studioImages.smartRefrigerator,
  },
  {
    id: 'washing-machines',
    name: 'Washing Machines',
    shortName: 'Washing',
    description: 'Front-load steam fabric care with whisper-quiet direct drive motors.',
    illustration: 'washing-machine',
  },
  {
    id: 'air-conditioners',
    name: 'Air Conditioners',
    shortName: 'Air Conditioners',
    description: 'Dual-inverter climate control built for Indian summers and efficiency.',
    illustration: 'air-conditioner',
  },
  {
    id: 'smart-watches',
    name: 'Smart Watches',
    shortName: 'Smart Watches',
    description: 'Sapphire-glass wearables for wellness tracking and seamless alerts.',
    illustration: 'smart-watch',
  },
  {
    id: 'headphones-earbuds',
    name: 'Headphones and Earbuds',
    shortName: 'Headphones',
    description: 'Reference active noise cancellation and studio-tuned wireless acoustics.',
    image: studioImages.wirelessHeadphones,
  },
  {
    id: 'speakers',
    name: 'Speakers',
    shortName: 'Speakers',
    description: 'Architectural room-filling wireless speakers and Dolby Atmos soundbars.',
    illustration: 'speaker',
  },
  {
    id: 'kitchen-appliances',
    name: 'Kitchen Appliances',
    shortName: 'Kitchen',
    description: 'Precision espresso systems, convection ovens, and countertop craft.',
    illustration: 'espresso-machine',
  },
  {
    id: 'cameras-accessories',
    name: 'Cameras and Accessories',
    shortName: 'Cameras',
    description: 'Full-frame mirrorless bodies, prime lenses, and stabilizer gear.',
    illustration: 'camera',
  },
  {
    id: 'other-gadgets',
    name: 'Other Electronic Gadgets',
    shortName: 'Gadgets',
    description: 'Air purifiers, docking hubs, and smart essentials for daily living.',
    illustration: 'air-purifier',
  },
];

export const categoryMap = new Map(categories.map((c) => [c.id, c]));
