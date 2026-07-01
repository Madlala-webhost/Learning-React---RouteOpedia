import { Navigate, useLocation } from "react-router-dom";
import { getAuthState } from "../utility/authutility";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = getAuthState(); // Step 25: Read authentication state to determine access.
  const location = useLocation(); // Step 26: Get the current location to redirect back after login.
  console.log(location); // Step 27: Log the current location for debugging purposes.
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} />; // Step 26: Redirect    unauthenticated users to the login page.
  }
  return children; // Step 27: Render the protected component if the user is authenticated.
}

export default ProtectedRoute;
