import ProductList from "../ProductList";

function Books() {
  return (
    <div>
      <h1>Books</h1>
      <ProductList
        filterType="books"
        title="Books"
        description="Browse our collection of books below:"
      />
    </div>
  );
}

export default Books;
