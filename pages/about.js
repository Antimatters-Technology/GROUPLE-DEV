import { Product } from "../api/products";

const About = async () => {
  const productNames = await Product.find({}, 'offer');
console.log(productNames);
    return <p>About</p>;
  };
  
  export default About;
  