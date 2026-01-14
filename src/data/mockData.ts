export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  images?: string[];
}

export const CATEGORIES = [
  { id: 'one-gram-gold', name: 'One Gram Gold', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800' },
  { id: 'ad-jewellery', name: 'AD Jewellery', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800' },
  { id: 'antique', name: 'Antique Jewellery', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800' },
  { id: 'pearl', name: 'Pearl Jewellery', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  // One Gram Gold
  {
    id: '1g-1',
    name: 'Traditional Gold Plated Necklace',
    price: 2500,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1620760460305-64bc14ae0193?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant one gram gold plated necklace with intricate design.'
  },
  {
    id: '1g-2',
    name: 'Gold Plated Jhumkas',
    price: 850,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1617038220319-33fc2a1b9b18?auto=format&fit=crop&q=80&w=600',
    description: 'Classic jhumkas suitable for any traditional occasion.'
  },
  {
    id: '1g-3',
    name: 'Temple Design Haran',
    price: 3200,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1596901323366-419b6748286a?auto=format&fit=crop&q=80&w=600',
    description: 'Long haram design inspired by temple architecture.'
  },
  {
    id: '1g-4',
    name: 'Gold Plated Bangles Set',
    price: 1200,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=600',
    description: 'Set of 4 intricately designed gold plated bangles.'
  },
  {
    id: '1g-5',
    name: 'Choker Necklace',
    price: 1800,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Stylish choker necklace with gold plating.'
  },
  {
    id: '1g-6',
    name: 'Peacock Design Pendant',
    price: 950,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=600',
    description: 'Beautiful pendant featuring a peacock motif.'
  },
  {
    id: '1g-7',
    name: 'Matte Finish Gold Chain',
    price: 1500,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600',
    description: 'Contemporary matte finish gold chain.'
  },
  {
    id: '1g-8',
    name: 'Bridal Waist Belt',
    price: 2800,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&q=80&w=600',
    description: 'Traditional waist belt for bridal wear.'
  },
  {
    id: '1g-9',
    name: 'Gold Plated Maang Tikka',
    price: 650,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1632766029584-601e3d640954?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant maang tikka to complete your look.'
  },
  {
    id: '1g-10',
    name: 'Layered Gold Necklace',
    price: 2100,
    category: 'one-gram-gold',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'Trendy layered necklace design.'
  },

  // AD Jewellery
  {
    id: 'ad-1',
    name: 'American Diamond Choker',
    price: 2200,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=600',
    description: 'Sparkling AD choker perfect for parties.'
  },
  {
    id: 'ad-2',
    name: 'AD Stud Earrings',
    price: 550,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Simple yet elegant AD stud earrings.'
  },
  {
    id: 'ad-3',
    name: 'Rose Gold AD Bracelet',
    price: 1200,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Delicate rose gold bracelet with AD stones.'
  },
  {
    id: 'ad-4',
    name: 'Heavy AD Bridal Set',
    price: 5500,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600',
    description: 'Complete bridal set with heavy AD work.'
  },
  {
    id: 'ad-5',
    name: 'AD Stone Ring',
    price: 800,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'Statement ring with a large AD stone.'
  },
  {
    id: 'ad-6',
    name: 'Silver Plated AD Necklace',
    price: 1800,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1599643477877-538eb83d57aa?auto=format&fit=crop&q=80&w=600',
    description: 'Silver plated necklace adorned with AD stones.'
  },
  {
    id: 'ad-7',
    name: 'AD Danglers',
    price: 950,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Long dangling earrings with AD stones.'
  },
  {
    id: 'ad-8',
    name: 'Minimalist AD Chain',
    price: 900,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1630132174825-7833bfefab44?auto=format&fit=crop&q=80&w=600',
    description: 'Minimalist chain perfect for daily wear.'
  },
  {
    id: 'ad-9',
    name: 'AD Bangles',
    price: 1400,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Shiny bangles studded with American Diamonds.'
  },
  {
    id: 'ad-10',
    name: 'Emerald & AD Necklace',
    price: 2500,
    category: 'ad-jewellery',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=600',
    description: 'Fusion necklace with Emerald and AD stones.'
  },

  // Antique
  {
    id: 'ant-1',
    name: 'Antique Lakshi Haram',
    price: 4500,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600',
    description: 'Heavy antique haram with Goddess Lakshmi motif.'
  },
  {
    id: 'ant-2',
    name: 'Antique Kemp Necklace',
    price: 3200,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1620760460305-64bc14ae0193?auto=format&fit=crop&q=80&w=600',
    description: 'Traditional necklace with Kemp stones.'
  },
  {
    id: 'ant-3',
    name: 'Antique Finish Jhumkas',
    price: 1100,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1617038220319-33fc2a1b9b18?auto=format&fit=crop&q=80&w=600',
    description: 'Rustic finish jhumkas for ethnic wear.'
  },
  {
    id: 'ant-4',
    name: 'Antique Bangle Set',
    price: 1800,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=600',
    description: 'Set of antique finish bangles.'
  },
  {
    id: 'ant-5',
    name: 'Guttapusalu Necklace',
    price: 3800,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1596901323366-419b6748286a?auto=format&fit=crop&q=80&w=600',
    description: 'Famous Guttapusalu design necklace.'
  },
  {
    id: 'ant-6',
    name: 'Antique Choker',
    price: 1900,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=600',
    description: 'Close neck antique choker.'
  },
  {
    id: 'ant-7',
    name: 'Antique Vaddanam',
    price: 4200,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&q=80&w=600',
    description: 'Heavy antique waist belt.'
  },
  {
    id: 'ant-8',
    name: 'Antique Bajuband',
    price: 1500,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600',
    description: 'Traditional armlet with antique finish.'
  },
  {
    id: 'ant-9',
    name: 'Kundan Antique Set',
    price: 5000,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600',
    description: 'Premium antique set with Kundan work.'
  },
  {
    id: 'ant-10',
    name: 'Antique Matte Earrings',
    price: 850,
    category: 'antique',
    image: 'https://images.unsplash.com/photo-1617038220319-33fc2a1b9b18?auto=format&fit=crop&q=80&w=600',
    description: 'Matte antique earring studs.'
  },

  // Pearl
  {
    id: 'pearl-1',
    name: 'Freshwater Pearl Necklace',
    price: 2800,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Classic single strand freshwater pearl necklace.'
  },
  {
    id: 'pearl-2',
    name: 'Pearl Drop Earrings',
    price: 600,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant pearl drop earrings.'
  },
  {
    id: 'pearl-3',
    name: 'Pearl & Gold Bangle',
    price: 1100,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=600',
    description: 'Gold plated bangle with embedded pearls.'
  },
  {
    id: 'pearl-4',
    name: 'Hyderabadi Pearl Set',
    price: 3500,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1599643477877-538eb83d57aa?auto=format&fit=crop&q=80&w=600',
    description: 'Authentic Hyderabadi pearl jewelry set.'
  },
  {
    id: 'pearl-5',
    name: 'Multi-layer Pearl Mala',
    price: 2200,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'Trendy multi-layered pearl necklace.'
  },
  {
    id: 'pearl-6',
    name: 'Pearl Choker',
    price: 1600,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Chic pearl choker for modern wear.'
  },
  {
    id: 'pearl-7',
    name: 'Pearl Bracelet',
    price: 800,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1630132174825-7833bfefab44?auto=format&fit=crop&q=80&w=600',
    description: 'Simple and classy pearl bracelet.'
  },
  {
    id: 'pearl-8',
    name: 'Baroque Pearl Earrings',
    price: 1200,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    description: 'Unique baroque shape pearl earrings.'
  },
  {
    id: 'pearl-9',
    name: 'Pearl Ring',
    price: 550,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    description: 'Adjustable ring with a pearl centerpiece.'
  },
  {
    id: 'pearl-10',
    name: 'Black Pearl Necklace',
    price: 3000,
    category: 'pearl',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    description: 'Rare and exotic black pearl necklace.'
  },
];
