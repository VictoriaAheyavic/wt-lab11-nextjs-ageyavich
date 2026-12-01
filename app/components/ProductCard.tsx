type ProductCardProps = {
  name: string;
  category: string;
  description: string;
  price: number;
  isAvailable: boolean;
};

export default function ProductCard({
  name,
  category,
  description,
  price,
  isAvailable,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div>
        <div className="card-header">
          <span className="badge-category">{category}</span>
          <span className={isAvailable ? "badge-available" : "badge-unavailable"}>
            {isAvailable ? "В наличии" : "Нет в наличии"}
          </span>
        </div>

        <h2>{name}</h2>
        <p className="product-desc">{description}</p>
      </div>

      <div className="card-footer">
        <p className="product-price">{price} BYN</p>
        <button className="btn" disabled={!isAvailable}>
          {isAvailable ? "Купить" : "Ожидается"}
        </button>
      </div>
    </article>
  );
}
