import { formatPrice } from './products';

function Cards({ product, addToCart }) {
  const {
    id,
    image,
    name,
    price,
    category,
    description,
    rating,
    stock
  } = product;

  return (
    <div className={`card ${!stock ? 'out-of-stock' : ''}`} key={id}>
      <div className="card-image-container">
        <img src={image} alt={name} />
        <span className="category-tag">{category}</span>
      </div>

      <div className="card-body">
        <div className="card-header">
          <h3>{name}</h3>
          <span className="rating-badge">★ {rating}</span>
        </div>

        <p className="description">{description}</p>

        <div className="card-footer">
          <div className="price-tag">
            {formatPrice(price)}
          </div>

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
            disabled={!stock}
          >
            {stock ? 'Add to Garage' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
