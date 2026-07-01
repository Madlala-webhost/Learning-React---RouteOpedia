# RouteOpedia Graphical Mind Map

```mermaid
mindmap
  root((RouteOpedia))
    Entry Layer
      main.jsx
        "Creates React root"
        "Wraps app in BrowserRouter"
      App.jsx
        "Global shell"
        "MainLayout + page container + footer"

    Routing Layer
      Routes/AppRouter.jsx
        "Defines all routes"
        "Maps URL -> page"
        Public Routes
          "/ -> Home"
          "/contact -> Contact"
          "/login -> Login"
          "* -> NotFound"
        Product Routes
          "/products -> ProductLayout"
          "index -> AllProducts"
          "/products/electronics -> Electronics"
          "/products/clothing -> Clothing"
          "/products/books -> Books"
          "/products/item/:id -> ProductDetail"
        Role Pages
          "/admin -> AdminPortal"
          "/customer -> CustomerPortal"

    Layouts
      layouts/MainLayout.jsx
        "Top navbar"
        "Global navigation"
        "Auth-aware Login/Logout button"
      layouts/ProductLayout.jsx
        "Feature layout for products"
        "Category tabs"
        "Outlet renders nested product pages"

    Core Pages
      pages/Home.jsx
        "Landing page"
        "Demonstrates programmatic navigation"
      pages/Contact.jsx
        "Contact information page"
      pages/NotFound.jsx
        "404 fallback"

    Product Feature
      pages/product/ProductList.jsx
        "Reusable product list"
        "Filters by category prop"
        "Links to detail page"
      pages/product/ProductDetail.jsx
        "Reads :id from URL"
        "Shows one product"
      pages/product/productcategory/AllProducts.jsx
        "Wrapper: passes filterType=all to ProductList"
      pages/product/productcategory/Electronics.jsx
        "Wrapper: passes filterType=electronics to ProductList"
      pages/product/productcategory/Clothing.jsx
        "Wrapper: passes filterType=clothing to ProductList"
      pages/product/productcategory/Books.jsx
        "Wrapper: passes filterType=books to ProductList"

    Auth & Role Feature
      pages/auth/Login.jsx
        "Demo login as admin/customer"
        "Calls setAuthState to save user"
        "Redirects to Home"
      pages/admin/AdminPortal.jsx
        "Admin-only destination page"
      pages/customer/CustomerPortal.jsx
        "Customer-only destination page"
      utility/authutility.js
        "In-memory auth state"
        "sessionStorage persistence"
        "Role helper checks"
        "logout function"

    Data Layer
      data/products.js
        "Product source data"
        "Helper functions"
```

## How to view

- Open [RouteOpedia-mindmap.md](RouteOpedia-mindmap.md)
- Use Markdown Preview in VS Code to see the rendered graphical map.
