import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import {
  addAdminUser,
  updateUserRole,
  deleteUser,
} from "../../store/slices/authSlice";

const AdminUsersPage = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.auth.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("customer");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    dispatch(addAdminUser({ name: name.trim(), email: email.trim(), role }));
    setName("");
    setEmail("");
    setRole("customer");
    toast.success("Account added to registry.");
  };

  return (
    <div className="space-y-10">
      <div className="pb-6 border-b border-[var(--border)]">
        <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
          Client Directory
        </div>
        <h1 className="font-display text-4xl mt-1">
          Accounts ({users.length})
        </h1>
      </div>

      {/* Add User Form */}
      <form
        onSubmit={handleAdd}
        className="border border-[var(--border)] bg-[var(--surface)] p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end text-xs"
      >
        <div className="md:col-span-4">
          <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Elena Rostova"
            className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div className="md:col-span-4">
          <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="elena@example.com"
            className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
            Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Users Table */}
      <div className="overflow-x-auto border border-[var(--border)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <th className="py-3.5 px-4 font-medium">Name</th>
              <th className="py-3.5 px-4 font-medium">Email</th>
              <th className="py-3.5 px-4 font-medium">Joined</th>
              <th className="py-3.5 px-4 font-medium">Role</th>
              <th className="py-3.5 px-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-[var(--surface)]">
                <td className="py-3.5 px-4 font-medium">{u.name}</td>
                <td className="py-3.5 px-4 text-[var(--muted)]">{u.email}</td>
                <td className="py-3.5 px-4 font-mono-num text-[var(--muted)]">
                  {u.joinedAt}
                </td>
                <td className="py-3.5 px-4">
                  <select
                    value={u.role}
                    onChange={(e) => {
                      dispatch(updateUserRole({ id: u.id, role: e.target.value }));
                      toast.success(`Updated ${u.name}'s role.`);
                    }}
                    className="px-2.5 py-1 font-mono-num uppercase text-[11px] bg-[var(--bg)] border border-[var(--border)] cursor-pointer"
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(deleteUser(u.id));
                      toast(`Removed ${u.name}.`);
                    }}
                    aria-label="Remove user"
                    className="p-1.5 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPage;
