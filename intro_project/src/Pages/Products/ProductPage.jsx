import React from 'react'
import { Link } from 'react-router-dom';

const products = [
  { id: 1, name: "Product 1", price: "$49.99", image: "https://images.pexels.com/photos/4273288/pexels-photo-4273288.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, name: "Product 2", price: "$59.99", image: "https://images.pexels.com/photos/12368210/pexels-photo-12368210.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, name: "Product 3", price: "$69.99", image: "https://images.pexels.com/photos/16100536/pexels-photo-16100536/free-photo-of-nike-dunk-low-setsubun-next-to-a-red-shoe-box.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, name: "Product 4", price: "$79.99", image: "https://images.pexels.com/photos/7460139/pexels-photo-7460139.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 5, name: "Product 5", price: "$89.99", image: "https://images.pexels.com/photos/16304371/pexels-photo-16304371/free-photo-of-nike-off-white-jordan-1-university-blue.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 6, name: "Product 6", price: "$99.99", image: "https://images.pexels.com/photos/1537671/pexels-photo-1537671.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 7, name: "Product 7", price: "$109.99", image: "https://images.pexels.com/photos/16918373/pexels-photo-16918373/free-photo-of-pair-of-blue-white-nike-air-jordan-sneakers-on-a-black-background.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 8, name: "Product 8", price: "$119.99", image: "https://images.pexels.com/photos/20066686/pexels-photo-20066686/free-photo-of-sneakers-on-black-background.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 9, name: "Product 9", price: "$129.99", image: "https://images.pexels.com/photos/9537432/pexels-photo-9537432.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 10, name: "Product 10", price: "$139.99", image: "https://images.pexels.com/photos/13536939/pexels-photo-13536939.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 11, name: "Product 11", price: "$149.99", image: "https://images.pexels.com/photos/10112912/pexels-photo-10112912.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 12, name: "Product 12", price: "$159.99", image: "https://images.pexels.com/photos/20247841/pexels-photo-20247841/free-photo-of-sneakers-on-display.jpeg?auto=compress&cs=tinysrgb&w=600" },
];
const ProductPage = () => {
  return (
    <>
       <Link to='/'><div className='text-white p-10 underline' style={{backgroundColor:'#211967'}}>Back to Home Page</div></Link>
          <div className="min-h-screen bg-gray-100 py-10" style={{backgroundColor:'#211967',color:'white'}}>
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-medium mb-2">{product.name}</h2>
                <p className="text-gray-600 font-semibold mb-4">{product.price}</p>
                <button className="w-full text-white py-2 rounded-md font-medium hover:bg-blue-600 transition" style={{backgroundColor:'#211967'}}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default ProductPage