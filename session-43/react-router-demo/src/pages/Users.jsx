import { Link, useLoaderData } from "react-router-dom";

export async function usersLoader() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default function Users() {
  const users = useLoaderData();

  return (
    <div>
      <h3>Users List 👥</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
