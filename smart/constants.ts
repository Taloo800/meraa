import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل', icon: '🏪' },
  { id: 'fruits', name: 'فواكه', icon: '🍎' },
  { id: 'vegetables', name: 'خضروات', icon: '🥦' },
  { id: 'dairy', name: 'ألبان', icon: '🥛' },
  { id: 'bakery', name: 'مخبوزات', icon: '🍞' },
  { id: 'meat', name: 'لحوم', icon: '🥩' },
];

export const PRODUCTS: Product[] = [
  { id: 1, name: 'تفاح أحمر', price: 8.50, category: 'fruits', image: 'https://picsum.photos/id/1080/400/300', unit: 'كجم' },
  { id: 2, name: 'موز طازج', price: 5.00, category: 'fruits', image: 'https://picsum.photos/id/102/400/300', unit: 'كجم' },
  { id: 3, name: 'طماطم', price: 4.25, category: 'vegetables', image: 'https://picsum.photos/id/225/400/300', unit: 'كجم' },
  { id: 4, name: 'خيار', price: 3.50, category: 'vegetables', image: 'https://picsum.photos/id/75/400/300', unit: 'كجم' },
  { id: 5, name: 'حليب كامل الدسم', price: 12.00, category: 'dairy', image: 'https://picsum.photos/id/60/400/300', unit: 'لتر' },
  { id: 6, name: 'جبنة بيضاء', price: 25.00, category: 'dairy', image: 'https://picsum.photos/id/30/400/300', unit: 'علبة' },
  { id: 7, name: 'خبز توست', price: 6.00, category: 'bakery', image: 'https://picsum.photos/id/431/400/300', unit: 'كيس' },
  { id: 8, name: 'كرواسون', price: 4.00, category: 'bakery', image: 'https://picsum.photos/id/292/400/300', unit: 'قطعة' },
  { id: 9, name: 'دجاج كامل', price: 35.00, category: 'meat', image: 'https://picsum.photos/id/493/400/300', unit: 'حبة' },
  { id: 10, name: 'لحم بقري', price: 65.00, category: 'meat', image: 'https://picsum.photos/id/292/400/300', unit: 'كجم' }, // Placeholder image repeated for simplicity
  { id: 11, name: 'برتقال', price: 6.50, category: 'fruits', image: 'https://picsum.photos/id/152/400/300', unit: 'كجم' },
  { id: 12, name: 'بطاطس', price: 3.00, category: 'vegetables', image: 'https://picsum.photos/id/695/400/300', unit: 'كجم' },
];
