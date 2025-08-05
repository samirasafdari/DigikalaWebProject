import products from '../data/products.json';

export function fetchProductsMock() {
  // simulate a network call:
  return new Promise(resolve => {
    setTimeout(() => resolve(products), 500);
  });
}