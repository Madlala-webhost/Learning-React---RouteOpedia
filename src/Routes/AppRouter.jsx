import { BrowserRouter, Routes, Route } from "react-router-dom"; // Step 2: Import routing tools to define URL-based page rendering.
import Home from "../pages/Home"; // Step 3: Import page components that will be mapped to routes.
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import ProductDetail from "../pages/product/ProductDetail";
import ProductLayout from "../layouts/ProductLayout";
import AllProducts from "../pages/product/productcategory/AllProducts";
import Electronics from "../pages/product/productcategory/Electronics";
import Clothing from "../pages/product/productcategory/Clothing";
import Books from "../pages/product/productcategory/Books";
import Login from "../pages/auth/Login";
import Admin from "../pages/admin/AdminPortal";
import Customer from "../pages/customer/CustomerPortal";
import ProtectedRoute from "./ProtectedRoute";
import AdminPortal from "../pages/admin/AdminPortal";
import RoleBasedRoute from "./RoleBasedRoute";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />{" "}
      {/* Step 4: Add the Home page route. */}
      <Route path="/contact" element={<Contact />} />{" "}
      {/* Step 5: Add the Contact page route. */}
      <Route path="*" element={<NotFound />} />{" "}
      {/* Step 6: Add a catch-all route for undefined URLs. */}
      <Route path="/products" element={<ProductLayout />}>
        <Route index element={<AllProducts />} />{" "}
        {/* Step 7: Add the default nested products route. */}
        <Route path="/products/electronics" element={<Electronics />} />
        <Route path="/products/clothing" element={<Clothing />} />
        <Route path="/products/books" element={<Books />} />
      </Route>
      {/* Step 8: Add product item detail route. */}
      <Route
        path="/products/item/:id"
        element={
          <ProtectedRoute>
            <ProductDetail />
          </ProtectedRoute> //if we pass the component as a child to the protected route then it will check for the authentication and if the user is authenticated then it will render the component otherwise it will redirect to the login page.
        }
      />{" "}
      {/* Step 9: Use a URL parameter (:id) to load product-specific details. */}
      <Route path="/login" element={<Login />} />{" "}
      <Route path="/admin" element={<RoleBasedRoute allowedRoles={['admin']}><AdminPortal /></RoleBasedRoute>} />{" "} {/*Here we wrap the AdminPortal component with RoleBasedRoute and pass the allowedRoles as a prop to it. The RoleBasedRoute component will check if the user is authenticated and if the user has the required role to access the admin portal. If the user is not authenticated, it will redirect to the login page. If the user is authenticated but does not have the required role, it will show an access denied message. If the user is authenticated and has the required role, it will render the AdminPortal component.*/}
      <Route path="/customer" element={<RoleBasedRoute allowedRoles={['customer']}><Customer /></RoleBasedRoute>} />{" "} {/* Step 10: Protect admin and customer routes with role-based access control. */}
    </Routes>
  );
}

export default AppRouter;
