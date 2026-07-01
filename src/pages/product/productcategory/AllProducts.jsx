import ProductList from "../ProductList";

function AllProducts() {
  return (
    <div>
      <h1>All Products</h1>
      <ProductList
        filterType="all"
        title="All Products"
        description="Browse our collection of products below:"
      />
    </div>
  );
}

export default AllProducts;
