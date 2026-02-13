import React from 'react';
import { useCart, Product } from './CartContext';

const productList: Product[] = [
  { id: 1, name: 'Product A', price: 10 },
  { id: 2, name: 'Product B', price: 20 },
  { id: 3, name: 'Product C', price: 30 },
];

const Products: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Products</h2>
      <ul>
        {productList.map(product => (
          <li key={product.id} style={{ margin: '10px 0' }}>
            {product.name} - ${product.price}
            <button style={{ marginLeft: '10px' }} onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
