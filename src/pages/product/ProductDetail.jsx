import { useParams, Link, useNavigate } from "react-router-dom"; // Step 47: Use route hooks to read params and navigate.
import { allProducts } from "../../data/products"; // Step 48: Load local product data for demo product details.
function ProductDetail() {
  const { id } = useParams(); // Step 49: Read product id from the URL parameter.
  const navigate = useNavigate(); // Step 50: Prepare navigate() for back navigation.
  const product = allProducts.find((p) => p.id === parseInt(id)); // Step 51: Find the matching product using the route id.
  if (!product) {
    return (
      <div>
        <Link to="/products" className="btn btn-outline-primary mt-4  mb-4">
          ⤿ Back to Products
        </Link>
        <h1>❌ Product not found</h1>
      </div>
    );
  }
  return (
    <div className="border rounded p-3 mt-4 mb-3">
      <div className="mt-3 ">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-primary"
        >
          {" "}
          {/* Step 52: Go back one page in browser history. */}⤿ Back to
          Products
        </button>
      </div>
      <h1>Product id: {id}</h1>{" "}
      {/* Step 53: Display product details resolved from the selected id. */}
      <h2>Product Name: {product.name}</h2>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
    </div>
  );
}

export default ProductDetail;
