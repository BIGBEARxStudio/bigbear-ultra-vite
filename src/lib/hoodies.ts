export type Hoodie = {
  id: string
  name: string
  image: string
  price: number
}

// Centralized images system: all paths point to /assets/hoodies/*
export const HOODIES: Hoodie[] = [
  { id: 'bb001', name: 'Concrete Gold', image: '/assets/hoodies/hoodie1.png', price: 799 },
  { id: 'bb002', name: 'Block Cream',   image: '/assets/hoodies/hoodie2.png', price: 799 },
  { id: 'bb003', name: 'Night Run',     image: '/assets/hoodies/hoodie3.png', price: 799 },
]
