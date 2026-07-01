import { allProducts } from "../../data/products"; // Step 54: Import product data for list rendering.
import { Link } from "react-router-dom"; // Step 55: Use Link for navigation to product detail pages.

function ProductList({ filterType, title, description }) {
  const getFilteredProducts = () => {
    if (filterType == "all") {
      return allProducts;
    }
    return allProducts.filter((p) => p.category === filterType);
  };

  return (
    <div className="py-2">
      <h2> {title}</h2>
      <p> {description}</p>
      <div className="mt-3">
        {getFilteredProducts().map(
          (
            product, // Step 56: Use map (not forEach) because map returns renderable JSX elements.
          ) => (
            <div key={product.id} className="border rounded p-3 mb-3">
              {" "}
              {/* Step 57: Use stable unique keys for efficient React list rendering. */}
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
              <Link
                to={`/products/item/${product.id}`}
                className="btn btn-outline-success"
              >
                View Details
              </Link>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export default ProductList;
