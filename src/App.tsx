import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import PublicPage from "./pages/PublicPage";
import PrivatePage from "./pages/PrivatePage";
import CallbackPage from "./pages/CallbackPage";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function HomePage() {
  const { isAuthenticated, user, login, logout } = useAuth();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>OIDC Demo with Microsoft</h1>
      <p>Welcome to the Microsoft OIDC Authentication Demo</p>

      {!isAuthenticated ? (
        <div style={{ marginTop: "2rem" }}>
          <button
            onClick={login}
            style={{ padding: "10px 20px", fontSize: "16px" }}
          >
            Sign in with Microsoft
          </button>
          <p style={{ marginTop: "1rem", color: "#666" }}>
            Click the button above to authenticate with Microsoft
          </p>
        </div>
      ) : (
        <div style={{ marginTop: "2rem" }}>
          <div
            style={{
              padding: "1rem",
              backgroundColor: "#e8f5e9",
              borderRadius: "8px",
              marginBottom: "1rem",
            }}
          >
            <p>✓ You are signed in as {user?.name}</p>
          </div>
          <button
            onClick={logout}
            style={{ padding: "10px 20px", fontSize: "16px" }}
          >
            Sign Out
          </button>
        </div>
      )}

      <nav style={{ marginTop: "2rem" }}>
        <h3>Navigation</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "0.5rem" }}>
            <Link to="/public">Public Page</Link>
          </li>
          <li style={{ marginBottom: "0.5rem" }}>
            <Link to="/private">Private Page</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/public" element={<PublicPage />} />
        <Route
          path="/private"
          element={
            <ProtectedRoute>
              <PrivatePage />
            </ProtectedRoute>
          }
        />
        <Route path="/callback" element={<CallbackPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
