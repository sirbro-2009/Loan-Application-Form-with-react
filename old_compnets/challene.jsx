import { useState } from 'react';

const initialProducts = [{
  id: 0,
  name: 'Baklava',
  count: 1,
}, {
  id: 1,
  name: 'Cheese',
  count: 5,
}, {
  id: 2,
  name: 'Spaghetti',
  count: 2,
}];

export default function ShoppingCart() {
  const [
    products,
    setProducts
  ] = useState(initialProducts)

  function handleIncreaseClick(productId) {
    let arry = [...products]
    ++arry[productId].count
    setProducts(arry)
  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
          {' '}
          (<b>{product.count}</b>)
          <button
          className='bg-white text-black w-5 m-2 rounded-xl'
          onClick={() => {
            handleIncreaseClick(product.id);
          }}>
            +
          </button>
          <button
          className='bg-white text-black w-5 m-2 rounded-xl'
          onClick={() => {
                if(product.count >1){
                    let arry = [...products]
                    --arry[product.id].count
                    setProducts(arry)
                }
                else {
                    let arry = [...products]
                    arry.splice(product.id,1)
                    setProducts(arry)
                }
          }}>
            -
          </button>
        </li>
      ))}
    </ul>
  );
}
