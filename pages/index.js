import { useEffect, useState } from 'react';


const Home = () => {
  const [products, setProducts] = useState([]);
console.log(products)
    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch('/api/products');
            const data = await response.json();
            console.log("yeh response",response)
            setProducts(data);
        };

        fetchProducts();
    }, []);

  return (
    <div>
            <h1>Products</h1>
            <ul>
                {products.map((product) => (
                    <li key={product._id}>{product.resturantName} - ${product.uniqueCode}</li>
                ))}
            </ul>
        </div>
  );
};

export default Home;