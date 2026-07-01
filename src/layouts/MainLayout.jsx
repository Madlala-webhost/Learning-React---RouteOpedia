import reactLogo from "../assets/react.svg";
import { Link, NavLink, useNavigate } from "react-router-dom"; // Step 10: Use Link/NavLink for SPA navigation without full-page reloads.
import { getAuthState, logout } from "../utility/authutility";
function MainLayout() {
  const navigate = useNavigate(); // Step 11: Use navigate() for programmatic redirects (for example after logout).
  const { isAuthenticated, currentUser } = getAuthState(); // Step 12: Read auth state to show/hide UI based on login status.
  console.log(currentUser);
  const handleLogout = () => {
    logout(); // Step 13: Clear auth state when user logs out.
    navigate("/");
  };
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src={reactLogo} height="30" />
        </Link>{" "}
        {/* Step 14: Make the logo navigate back to Home. */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto my-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>{" "}
              {/* Step 15: Add Contact navigation using NavLink. */}
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                Products
              </NavLink>{" "}
              {/* Step 16: Add Products navigation using NavLink. */}
            </li>
         {/*How do I conditionally show Admin link based on authentication? */}
            {isAuthenticated ? (
              <li className="nav-item">
                <NavLink className="nav-link" to={`/${currentUser.role}`}>
                  {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} {/* Step 17: Dynamically show Admin or Customer link based on user role. */}
                </NavLink>
              </li>

            ) : (
              <>
              <li className="nav-item">
              <NavLink className="nav-link" to="/admin">
                Admin
              </NavLink>{" "}
              {/* Step 17: Add Admin navigation using NavLink. */}
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/customer">
                Customer
              </NavLink>{" "}
              {/* Step 18: Add Customer navigation using NavLink. */}
            </li>
              </>
              
            )}
              
          </ul>
          <div className="d-flex align-items-center gap-2">
            {isAuthenticated ? (
              <>
                {currentUser.email} {/* Step 17: Show logged-in user's email in the navbar. */}
                <button onClick={handleLogout} className="btn btn-outline-danger">
                  Logout
                </button>
              </>
            ) : (
              <NavLink className="btn btn-primary" to="/login">
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default MainLayout;
