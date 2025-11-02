import { Link } from "react-router-dom";

export default function PublicPage() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Public Page</h1>
      <p>This page is accessible to everyone.</p>
      <div style={{ marginTop: "2rem" }}>
        <Link to="/private" style={{ marginRight: "1rem" }}>
          Go to Private Page (requires login)
        </Link>
      </div>
    </div>
  );
}
