import { useNavigate } from 'react-router-dom';

function ProductTile({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };


  return (
    <div className="product-tile" onClick={handleClick}>
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />

      </div>
      
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-pricing">
          <span className="current-price">
            {typeof product.price === 'number' && product.price > 1000 
              ? `UGX ${product.price.toLocaleString()}` 
              : `UGX ${product.price}`}
          </span>
          {product.originalPrice && (
            <span className="original-price-small">
              {typeof product.originalPrice === 'number' && product.originalPrice > 1000 
                ? `UGX ${product.originalPrice.toLocaleString()}` 
                : `UGX ${product.originalPrice}`}
            </span>
          )}
        </div>

       
        
        <button className="quick-view-btn" onClick={(e) => {
          e.stopPropagation();
          navigate(`/product/${product.id}`);
        }}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductTile;
