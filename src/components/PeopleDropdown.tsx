import React, { useEffect, useState } from "react";
import { getUsers, type User } from "../services/UserService";

interface Props {
  onSelect: (user: User) => void;
}

export default function PeopleDropdown({ onSelect }: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<User | null>(null);

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => setError("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-border"></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="mt-3">
      <select
        className="form-select"
        onChange={(e) => {
          const user = users.find(u => u.id === Number(e.target.value));
          if (user) {
            setSelected(user);
            onSelect(user);
          }
        }}
      >
        <option value="">Select a person</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>{u.name}</option>
        ))}
      </select>

      {selected && (
        <div className="card mt-3 p-3">
          <h5>{selected.name}</h5>
          <p>Email: {selected.email}</p>
          <p>Phone: {selected.phone}</p>
          {selected.company && <p>Company: {selected.company.name}</p>}
        </div>
      )}
    </div>
  );
}
