import { Link, Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div>
      <header style={{ padding: "10px", background: "#eee" }}>
        <h2>🌐 React Router Demo</h2>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/users">Users</Link>
        </nav>
      </header>

      <main style={{ padding: "20px" }}>
        {/* Nested routes will appear here */}
        <Outlet />
      </main>
    </div>
  );
}
