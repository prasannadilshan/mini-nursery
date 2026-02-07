import  { useEffect, useState } from "react";
import  { getUsers,type User } from "../services/UserService";

type PeopleDropdownProps = {
  onSelect?: (user: User | null) => void;
};

const PeopleDropdown: React.FC<PeopleDropdownProps> = ({ onSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedId, setSelectedId] = useState<number | "">("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getUsers();
        setUsers(data);
      } catch (e) {
        setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (!value) {
      setSelectedId("");
      setSelectedUser(null);
      onSelect?.(null);
      return;
    }

    const id = Number(value);
    setSelectedId(id);
    const user = users.find((u) => u.id === id) || null;
    setSelectedUser(user);
    onSelect?.(user);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title mb-3">People</h5>

        {loading && (
          <div className="text-center">
            <div className="spinner-border" role="status" />
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <select
              className="form-select mb-3"
              value={selectedId}
              onChange={handleChange}
            >
              <option value="">Select a person</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>

            {selectedUser && (
              <div className="card">
                <div className="card-body">
                  <h6 className="card-title mb-1">{selectedUser.name}</h6>
                  {selectedUser.email && (
                    <p className="mb-1 small">Email: {selectedUser.email}</p>
                  )}
                  {selectedUser.phone && (
                    <p className="mb-1 small">Phone: {selectedUser.phone}</p>
                  )}
                  {selectedUser.company?.name && (
                    <p className="mb-0 small">
                      Company: {selectedUser.company.name}
                    </p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default PeopleDropdown;
