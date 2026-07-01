import { Outlet, NavLink } from "react-router-dom"; // Step 38: Use Outlet to render nested product category routes.

function ProductLayout() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h1>Product category</h1>
          <p>Explore our wide range of products across various categories.</p>
          <nav className="mb-3 border rounded">
            <div className="p-3">
              <div className="d-flex gap-2 flex-wrap">
                <NavLink to="/products" end className="btn btn-outline-success">
                  All Products
                </NavLink>{" "}
                {/* Step 39: Add default Products category link. */}
                <NavLink
                  to="/products/electronics"
                  className="btn btn-outline-success"
                >
                  Electronics
                </NavLink>{" "}
                {/* Step 40: Add Electronics category link. */}
                <NavLink
                  to="/products/clothing"
                  className="btn btn-outline-success"
                >
                  Clothing
                </NavLink>{" "}
                {/* Step 41: Add Clothing category link. */}
                <NavLink
                  to="/products/books"
                  className="btn btn-outline-success"
                >
                  Books
                </NavLink>{" "}
                {/* Step 42: Add Books category link. */}
              </div>
            </div>
          </nav>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default ProductLayout;
