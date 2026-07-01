import { Navigate, useLocation } from "react-router-dom";    
import { getAuthState, hasAnyRole } from "../utility/authutility";

function RoleBasedRoute({children, allowedRoles}) {
    const location = useLocation();
    const {isAuthenticated,currentUser} = getAuthState(); // Step 25: Read authentication state to determine access.
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} />; // Step 26: Redirect unauthenticated users to the login page.
    }
    if (!hasAnyRole(allowedRoles)) { // if the user is authenticated but does not have any of the allowed roles, redirect to unauthorized page.
        return <div style={{textAlign: 'center', padding: '50px'}}>
            <h1>Access denied</h1>
            <p>You do not have permission to view this page.</p>
            <p>Your role: {currentUser.role}</p>
            <p>Required role(s): {allowedRoles.join(", ")}</p>
            <button onClick={() => window.history.back()} className="btn btn-secondary mt-3">Go Back</button>
        </div>
        // Step 27: Redirect authenticated users without the required role to an unauthorized page.
    }
    return children; // Step 27: Render the protected component if the user is authenticated.
}

export default RoleBasedRoute;