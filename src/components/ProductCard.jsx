function formatPrice(price) {
  return price.toLocaleString(
    'pt-BR',
    {
      style: 'currency',
      currency: 'BRL'
    }
  );
}

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.imageUrl}
        alt={product.title}
      />

      <div className="product-info">
        <span className="product-tag">
          {product.tag}
        </span>

        <h3>{product.title}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-price-btn">
          <span className="product-price">
            {formatPrice(product.price)}
          </span>

          <button
            className="btn-buy"
            onClick={() =>
              alert(
                `Produto ${product.title} adicionado ao carrinho!`
              )
            }
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}