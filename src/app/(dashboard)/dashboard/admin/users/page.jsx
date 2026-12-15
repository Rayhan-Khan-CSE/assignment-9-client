
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import { Loader2, Search, ShieldCheck, Users } from "lucide-react";

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");
    const [loading, setLoading] = useState(true);
    const [updatingUser, setUpdatingUser] = useState(null);

    // Load users when page opens
    useEffect(() => {
        let ignore = false;

        const fetchUsers = async () => {
            try {
                const result = await apiFetch("/admin/users");

                if (!ignore) {
                    setUsers(
                        Array.isArray(result.data) ? result.data : []
                    );
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(
                        error.message || "Failed to load users!"
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();

        return () => {
            ignore = true;
        };
    }, []);

    // Refresh users after blocking or unblocking
    const loadUsers = async () => {
        try {
            const result = await apiFetch("/admin/users");

            setUsers(
                Array.isArray(result.data) ? result.data : []
            );
        } catch (error) {
            toast.error(
                error.message || "Failed to refresh users!"
            );
        }
    };

    // Block or Unblock User
    const toggleBlock = async (user) => {
        // Admin cannot block another admin
        if (user.role === "admin") {
            toast.error("You cannot block or unblock an admin!");
            return;
        }

        if (updatingUser === user._id) return;

        try {
            setUpdatingUser(user._id);

            await apiFetch(`/admin/users/${user._id}/block`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    isBlocked: !user.isBlocked,
                }),
            });

            toast.success(
                user.isBlocked
                    ? "User unblocked successfully!"
                    : "User blocked successfully!"
            );

            await loadUsers();
        } catch (error) {
            toast.error(
                error.message || "Failed to update user status!"
            );
        } finally {
            setUpdatingUser(null);
        }
    };

    // Search and Role Filter
    const filteredUsers = users.filter((user) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            user.name?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText);

        const matchesRole =
            role === "all" || user.role === role;

        return matchesSearch && matchesRole;
    });

    // Loading State
    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <Loader2 className="h-9 w-9 animate-spin text-[#C62828]" />
                <span className="ml-3 font-semibold text-[#8B1E1E]">
                    Loading users...
                </span>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Manage Users
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    View and manage registered users.
                </p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#80675B]" />

                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-11 w-full rounded-xl border border-[#EAD7C7] bg-white pl-11 pr-4 outline-none focus:border-[#C62828]"
                    />
                </div>

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-11 rounded-xl border border-[#EAD7C7] bg-white px-4"
                >
                    <option value="all">All Roles</option>
                    <option value="customer">Customer</option>
                    <option value="vendor">Vendor</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            {/* Users Count */}
            <div className="flex items-center gap-2 text-sm text-[#80675B]">
                <Users size={18} className="text-[#C62828]" />
                Total Users: <strong>{filteredUsers.length}</strong>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#F0DDCD] bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F2] text-[#8B1E1E]">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredUsers.map((user) => (
                            <tr
                                key={user._id}
                                className="border-t border-[#F0DDCD]"
                            >
                                <td className="p-4 font-semibold">
                                    {user.name || "Unknown User"}
                                </td>

                                <td className="p-4">
                                    {user.email}
                                </td>

                                <td className="p-4 capitalize">
                                    {user.role}
                                </td>

                                <td className="p-4">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                            user.isBlocked
                                                ? "bg-red-100 text-red-600"
                                                : "bg-green-100 text-green-600"
                                        }`}
                                    >
                                        {user.isBlocked
                                            ? "Blocked"
                                            : "Active"}
                                    </span>
                                </td>

                                {/* Admin Protection */}
                                <td className="p-4">
                                    {user.role === "admin" ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-500">
                                            <ShieldCheck size={15} />
                                            Protected Admin
                                        </span>
                                    ) : (
                                        <button
                                            onClick={() => toggleBlock(user)}
                                            disabled={
                                                updatingUser === user._id
                                            }
                                            className={`inline-flex min-w-24 items-center justify-center gap-2 rounded-lg px-4 py-2 font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                                user.isBlocked
                                                    ? "bg-green-600 hover:bg-green-700"
                                                    : "bg-red-600 hover:bg-red-700"
                                            }`}
                                        >
                                            {updatingUser === user._id ? (
                                                <>
                                                    <Loader2
                                                        size={16}
                                                        className="animate-spin"
                                                    />
                                                    Please wait
                                                </>
                                            ) : (
                                                user.isBlocked
                                                    ? "Unblock"
                                                    : "Block"
                                            )}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {filteredUsers.length === 0 && (
                    <p className="p-8 text-center text-[#80675B]">
                        No users found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default UsersPage;
