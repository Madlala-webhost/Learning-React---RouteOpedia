import ProductList from "../ProductList";

function Clothing() {
  return (
    <div>
      <h1>Clothing category</h1>
      <ProductList
        filterType="clothing"
        title="Clothing"
        description="Browse our collection of clothing below:"
      />
    </div>
  );
}

export default Clothing;
