import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  isAvailable: boolean;
};

async function getProducts(): Promise<Product[]> {
  const response = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  return response.json();
}

export default async function Products() {
  const products = await getProducts();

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
