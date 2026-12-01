import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <main className="container">
      <h1 className="page-title">Товары</h1>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            category={product.category}
            description={product.description}
            price={product.price}
            isAvailable={product.isAvailable}
          />
        ))}
      </div>
    </main>
  );
}
