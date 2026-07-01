let isAuthenticated = false; // Step 25: Keep a simple in-memory auth flag for demo authentication.
let currentUser = null; // Step 26: Keep the currently logged-in user object for role checks.

try {
  const storedAuth = sessionStorage.getItem("demoAuth"); // Step 27: Restore auth state from sessionStorage on app load.
  if (storedAuth) {
    const authData = JSON.parse(storedAuth); // Step 28: Parse stored auth JSON into a usable object.
    isAuthenticated = authData.isAuthenticated; // Step 29: Restore boolean auth flag.
    currentUser = authData.currentUser; // Step 30: Restore current user information.
  }
} catch (e) {
  console.log("Could not retrieve auth data", e); // Step 31: Log retrieval/parsing issues from sessionStorage.
}

function getAuthState() {
  return { isAuthenticated, currentUser }; // Step 32: Provide a function to read the current auth state for use in components and routes.
}

function setAuthState(auth, user = null) { // Step 33: Provide a function to update auth state after login/logout actions.
  isAuthenticated = auth;
  currentUser = user;
  try {
    sessionStorage.setItem( // Step 34: Persist the updated auth state to sessionStorage for persistence across page reloads.
      "demoAuth",
      JSON.stringify({ isAuthenticated, currentUser }),
    ); // Step 34: Persist auth state to sessionStorage after login/logout updates.
  } catch (e) {
    console.log("Could not store auth data", e);
  }
}
function hasRole(role) {
  return currentUser?.role === role; // Step 33: Check if current user matches one required role.
}
function hasAnyRole(roles) {
  return roles.includes(currentUser?.role); // Step 34: Check if current user is in any allowed role.
}
function logout() {
  setAuthState(false, null); // Step 35: Reset auth state and clear the active user on logout.
  try {
    sessionStorage.removeItem("demoAuth"); // Step 36: Remove persisted auth data from sessionStorage on logout.
  } catch (e) {
    console.log("Could not clear auth data", e);
  }
}
export { getAuthState, setAuthState, hasRole, hasAnyRole, logout };
