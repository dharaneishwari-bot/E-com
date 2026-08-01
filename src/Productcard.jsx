function Productcard({title,image,price}) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <div className="product-meta">
        <span className="product-price">${price}</span>
        <span>Shop now</span>
      </div>
    </div>
  )
}
export default Productcard