import ProductList from "../ProductList";

function Electronics() {
  return (
    <div>
      <h1>Electronics category</h1>
      <ProductList
        filterType="electronics"
        title="Electronics"
        description="Browse our collection of electronics below:"
      />
    </div>
  );
}

export default Electronics;
