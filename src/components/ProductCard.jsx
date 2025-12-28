import "../styles/productCard.css"

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      
      {/* Image */}
      <div className="product-image">
        <img src={product.image_url} alt={product.name} />
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>

      {/* Info */}
      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="price">
          ${product.price}
          <span> / {product.unit}</span>
        </p>
      </div>

      {/* Add button */}
      <button className="add-btn">+</button>

    </div>
  )
}
