import car1 from "../assets/product1.png";
import car2 from "../assets/product2.png";
import car3 from "../assets/product3.png";
import car5 from "../assets/product5.png";
import car6 from "../assets/product6.png";
import car7 from "../assets/product7.png";


export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);
};

const products = [
  {
    id: 1,
    name: "Range Rover Autobiography",
    price: 135000,
    image: car1,
    category: "SUV",
    description: "Luxury full-size SUV offering refined power and superior ride comfort.",
    rating: 4.8,
    stock: true
  },
  {
    id: 2,
    name: "Ford Mustang GT",
    price: 48500,
    image: car2,
    category: "Muscle Car",
    description: "High-performance sports coupe with a classic V8 engine sound.",
    rating: 4.7,
    stock: true
  },
  {
    id: 3,
    name: "BMW M3 Competition",
    price: 82000,
    image: car3,
    category: "Sedan",
    description: "Precision-engineered sports sedan designed for road agility.",
    rating: 4.9,
    stock: true
  },
  {
    id: 4,
    name: "Mercedes-AMG G 63",
    price: 182000,
    image: car5,
    category: "SUV",
    description: "Iconic off-road luxury vehicle with handcrafted twin-turbo power.",
    rating: 4.9,
    stock: false
  },
  {
    id: 5,
    name: "Rolls-Royce Ghost",
    price: 350000,
    image: car6,
    category: "Luxury",
    description: "Ultra-luxury sedan delivering a quiet, effortless travel experience.",
    rating: 5.0,
    stock: true
  },
  {
    id: 6,
    name: "Shelby Mustang GT500",
    price: 86500,
    image: car7,
    category: "Muscle Car",
    description: "Track-ready machine delivering immense acceleration and downforce.",
    rating: 4.9,
    stock: true
  }
];

export default products;
