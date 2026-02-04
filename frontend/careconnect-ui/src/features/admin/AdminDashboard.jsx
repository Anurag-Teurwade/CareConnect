import { useEffect, useState } from "react";
import { useAuth } from "../../app/AuthProvider";
import {
  getAllUsers,
  approveUser,
  getAllRequests,
  updateRequestStatus,
} from "../../services/adminService";

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [view, setView] = useState("users");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [u, r] = await Promise.all([
        getAllUsers(user.token),
        getAllRequests(user.token),
      ]);
      setUsers(u);
      setRequests(r);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!confirm("Approve this user?")) return;
    await approveUser(id, user.token);
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, approved: true } : u))
    );
  };

  const handleRequestAction = async (id, status) => {
    if (!confirm(`${status} this request?`)) return;
    await updateRequestStatus(id, status, user.token);
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const pendingUsers = users.filter((u) => !u.approved).length;
  const pendingRequests = requests.filter(
    (r) => r.status === "PENDING" || !r.status
  ).length;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">
        <div className="px-6 py-5 text-xl font-bold text-blue-600">
          Admin Panel
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <button
            onClick={() => setView("users")}
            className={`w-full text-left px-4 py-2 rounded-lg ${
              view === "users"
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            👤 Users
          </button>

          <button
            onClick={() => setView("requests")}
            className={`w-full text-left px-4 py-2 rounded-lg ${
              view === "requests"
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            📄 Requests
          </button>
        </nav>

        <button
          onClick={logout}
          className="m-4 text-sm text-red-600 hover:underline"
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <StatCard title="Total Users" value={users.length} />
          <StatCard title="Pending Users" value={pendingUsers} />
          <StatCard title="Pending Requests" value={pendingRequests} />
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow">
          <div className="border-b px-6 py-4 text-lg font-semibold">
            {view === "users" ? "User Management" : "Donation Requests"}
          </div>

          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading...</div>
          ) : view === "users" ? (
            <UsersTable users={users} onApprove={handleApprove} />
          ) : (
            <RequestsTable
              requests={requests}
              onAction={handleRequestAction}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

/* ---------- Components ---------- */

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <div className="text-sm text-gray-500">{title}</div>
    <div className="text-2xl font-bold mt-1">{value}</div>
  </div>
);

const UsersTable = ({ users, onApprove }) => (
  <table className="w-full text-sm">
    <thead className="bg-gray-50">
      <tr>
        <Th>User</Th>
        <Th>Role</Th>
        <Th>Status</Th>
        <Th>Action</Th>
      </tr>
    </thead>
    <tbody>
      {users.map((u) => (
        <tr key={u.id} className="border-t">
          <Td>
            <div className="font-medium">{u.email}</div>
            <div className="text-gray-500">{u.mobile}</div>
          </Td>
          <Td>{u.role}</Td>
          <Td>
            <Badge type={u.approved ? "success" : "warning"}>
              {u.approved ? "Approved" : "Pending"}
            </Badge>
          </Td>
          <Td>
            {!u.approved && (
              <button
                onClick={() => onApprove(u.id)}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Approve
              </button>
            )}
          </Td>
        </tr>
      ))}
    </tbody>
  </table>
);

const RequestsTable = ({ requests, onAction }) => (
  <table className="w-full text-sm">
    <thead className="bg-gray-50">
      <tr>
        <Th>Beneficiary</Th>
        <Th>Details</Th>
        <Th>Amount</Th>
        <Th>Status</Th>
        <Th>Action</Th>
      </tr>
    </thead>
    <tbody>
      {requests.map((r) => (
        <tr key={r.id} className="border-t">
          <Td>
            <div className="font-medium">{r.beneficiaryName}</div>
            <div className="text-gray-500">{r.date}</div>
          </Td>
          <Td>
            <div className="font-medium">{r.title}</div>
            <div className="text-gray-500 truncate max-w-xs">
              {r.description}
            </div>
          </Td>
          <Td>₹{r.amountNeeded}</Td>
          <Td>
            <Badge
              type={
                r.status === "APPROVED"
                  ? "success"
                  : r.status === "REJECTED"
                  ? "danger"
                  : "warning"
              }
            >
              {r.status || "PENDING"}
            </Badge>
          </Td>
          <Td>
            {(r.status === "PENDING" || !r.status) && (
              <div className="flex gap-2">
                <ActionBtn
                  color="green"
                  onClick={() => onAction(r.id, "APPROVED")}
                >
                  Approve
                </ActionBtn>
                <ActionBtn
                  color="red"
                  onClick={() => onAction(r.id, "REJECTED")}
                >
                  Reject
                </ActionBtn>
              </div>
            )}
          </Td>
        </tr>
      ))}
    </tbody>
  </table>
);

/* ---------- UI Helpers ---------- */

const Th = ({ children }) => (
  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
    {children}
  </th>
);

const Td = ({ children }) => (
  <td className="px-6 py-4 whitespace-nowrap">{children}</td>
);

const Badge = ({ type, children }) => {
  const styles = {
    success: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-700",
    warning: "bg-yellow-100 text-yellow-700",
  };
  return (
    <span className={`px-2 py-1 text-xs rounded ${styles[type]}`}>
      {children}
    </span>
  );
};

const ActionBtn = ({ color, children, ...props }) => (
  <button
    {...props}
    className={`px-3 py-1 text-white rounded bg-${color}-600 hover:bg-${color}-700`}
  >
    {children}
  </button>
);