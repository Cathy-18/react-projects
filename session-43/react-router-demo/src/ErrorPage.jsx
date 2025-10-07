import { useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  return (
    <div style={{ padding: "20px", color: "red" }}>
      <h2>❌ Oops! Page Not Found</h2>
      <p>{error.statusText || error.message}</p>
    </div>
  );
}
