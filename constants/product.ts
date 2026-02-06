export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Kopi Arabica 250g",
    price: 65000,
    category: "Coffee",
    image: "https://picsum.photos/seed/kopi1/400/400",
    description: "Arabica wangi, cocok buat V60 dan espresso.",
    rating: 4.6,
  },
  {
    id: "p2",
    name: "Kopi Robusta 250g",
    price: 45000,
    category: "Coffee",
    image: "https://picsum.photos/seed/kopi2/400/400",
    description: "Robusta strong, body tebal, pahit nikmat.",
    rating: 4.3,
  },
  {
    id: "p3",
    name: "Tumbler Stainless 500ml",
    price: 99000,
    category: "Accessories",
    image: "https://picsum.photos/seed/tumbler/400/400",
    description: "Tahan panas/dingin, cocok buat ngopi on the go.",
    rating: 4.7,
  },
  {
    id: "p4",
    name: "Cookies Coklat",
    price: 22000,
    category: "Snack",
    image: "https://picsum.photos/seed/cookies/400/400",
    description: "Manisnya pas, teman terbaik buat kopi.",
    rating: 4.2,
  },
];
