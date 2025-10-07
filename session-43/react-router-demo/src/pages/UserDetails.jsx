import { useLoaderData } from "react-router-dom";

export async function userDetailsLoader({ params }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
  return res.json();
}

export default function UserDetails() {
  const user = useLoaderData();

  return (
    <div>
      <h3>User Details 📄</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>City:</strong> {user.address.city}</p>
    </div>
  );
}
