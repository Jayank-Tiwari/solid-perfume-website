export type Product = {
    id: number
    name: string
    price: number
    image: string
}

export const products: Product[] = [
    {
    id: 1,
    name: "Amber Musk",
    price: 799,
    image: "/perfume1.jpg",
  },
  {
    id: 2,
    name: "Vanilla Oud",
    price: 899,
    image: "/perfume2.jpg",
  },
  {
    id: 3,
    name: "Citrus Bloom",
    price: 699,
    image: "/perfume3.jpg",
  },
]