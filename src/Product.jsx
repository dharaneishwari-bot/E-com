import { useState,useEffect } from "react";
import Productcard from "./Productcard";
function Products({serachquery}) {

const [products, setproducts] = useState([])


//fetch the products data from the server
 let filteredproducts=products.filter((p)=>{
  return p.title.toLowerCase().includes(serachquery.toLowerCase())
 })
useEffect(() => {
 fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setproducts(data));


}, [])
  return (
    <section className="section-card">
      <div className="section-heading">
        <h2>Featured products</h2>
        <span>{filteredproducts.length} items</span>
      </div>

      <div className="products-grid">
        {
          filteredproducts.map((p)=>{
            return <Productcard key={p.id} title={p.title} image={p.image} price={p.price} />
          })
        }
      </div>
    </section>
  )
}

export default Products