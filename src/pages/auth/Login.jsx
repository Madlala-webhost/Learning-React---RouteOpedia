import { setAuthState } from "../../utility/authutility";
import { useNavigate, useLocation } from "react-router-dom"; // Step 19: Import useNavigate for redirecting after login.

function Login() {
  const navigate = useNavigate(); // Step 20: Initialize navigate() inside the component.
  const location = useLocation(); // Step 24: Get the location state to redirect back after login.
  const from= location.state?.from?.pathname || "/"; // Step 24: Determine the page to redirect to after login (default to home).
  const handleFakeLogin = (role) => {
    // Step 21: Receive selected role from the login button click.
    const users = {
      admin: { email: "admin@demo.com", name: "admin User", role: "admin" },
      customer: {
        email: "customer@demo.com",
        name: "Customer User",
        role: "customer",
      },
    };
    setAuthState(true, users[role]); // Step 22: Save authenticated state and selected demo user.
    navigate(from); // Step 23: Redirect to Home after successful login.
  };

  return (
    <div className="container p-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4 border rounded p-4 shadow-sm">
          <div className="text-center py-5">
            <h1 className="mb-4">
              <i className="bi bi-shield-lock-fill me-2"></i>
              Login
            </h1>
            <p className="text-muted mb-4">
              Choose your role for demo purposes:
            </p>

            <div className="d-grid gap-3 mb-4">
              <button
                onClick={() => handleFakeLogin("admin")}
                className="btn btn-danger btn-lg"
              >
                {" "}
                {/* Step 24: Trigger admin demo login on button click. */}
                <i className="bi bi-person-gear me-2"></i>
                Login as Admin
              </button>
              <button
                onClick={() => handleFakeLogin("customer")}
                className="btn btn-primary btn-lg"
              >
                <i className="bi bi-person-circle me-2"></i>
                Login as Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
