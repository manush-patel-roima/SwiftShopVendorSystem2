// import React from 'react';
// import {type Product } from '../types';

// const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
//   const { name, price, category, stockQuantity } = product;
//   const isOutOfStock = stockQuantity === 0;
//   const isLimited = stockQuantity > 0 && stockQuantity < 5;
//   const isPremium = price > 500;

//   return (
//     <div className={`relative bg-white p-4 shadow-lg rounded-lg ${isOutOfStock ? 'opacity-50' : ''}`}>
//       <div className="absolute top-2 right-2 flex space-x-2">
//         {isPremium && (
//           <span className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white bg-blue-600 rounded-full">Premium</span>
//         )}
//         {isLimited && (
//           <span className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white bg-orange-500 rounded-full">Limited</span>
//         )}
//       </div>

//       <h3 className="text-lg font-bold mt-4 dark:text-indigo-400">{name}</h3>
//       <p className="text-gray-600">Category: {category}</p>
//       <p className="text-xl font-semibold mt-2">${price.toFixed(2)}</p>
//       <p className={`mt-2 ${isOutOfStock ? 'text-red-600 font-bold' : 'text-gray-800'}`}>
//         Stock: {stockQuantity} units
//       </p>

//       {isOutOfStock && (
//         <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-lg">
//           <span className="text-white text-2xl font-bold">OUT OF STOCK</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductCard;

import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface ProductProps {
  product: {
    id: number;
    title: string;
    price: number;
    category: string;
  };
}

const ProductCard: React.FC<ProductProps> = ({ product }) => {
  const handleAddToCart = () => {
    
    console.log(`Added ${product.title} to cart!`);
  };

  return (
    <div className="border p-4 rounded-lg shadow-lg bg-white flex flex-col">
     
      <h3 className="text-lg font-semibold mb-2 dark:text-indigo-400">{product.title}</h3>
      <p className="text-gray-600 mb-2">{product.category}</p>
      <p className="text-xl font-bold text-blue-600 mb-4">${product.price.toFixed(2)}</p>
      <button
        onClick={handleAddToCart}
        className="mt-auto bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 flex items-center justify-center"
      >
        <ShoppingCart className="w-4 h-4 mr-2" />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
