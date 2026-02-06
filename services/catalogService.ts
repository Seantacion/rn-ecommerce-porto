import { Product } from '@/types/catalog.types';

export const fetchCatalogFromServer = async (): Promise<Product[]> => {
  // simulasi network delay
  await new Promise(res => setTimeout(res, 800));

  return [
    {
      id: '1',
      name: 'Arabica Coffee',
      price: 45000,
      category: 'drink',
    },
    {
      id: '2',
      name: 'Matcha Latte',
      price: 38000,
      category: 'drink',
    },
    {
      id: '3',
      name: 'Eco Tote Bag',
      price: 75000,
      category: 'fashion',
    },
    {
      id: '4',
      name: 'Wireless Earbuds',
      price: 299000,
      category: 'tech',
    },
  ];
};
