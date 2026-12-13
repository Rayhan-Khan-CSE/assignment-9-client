"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");
    const [loading, setLoading] = useState(true);

    const loadUsers = async () => {
        try {
            const result = await apiFetch("/admin/users");
            setUsers(result.data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let ignore = false;

        const fetchUsers = async () => {
            try {
                const result = await apiFetch("/admin/users");

                if (!ignore) setUsers(result.data);
            } catch (error) {
                if (!ignore) toast.error(error.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        fetchUsers();

        return () => {
            ignore = true;
        };
    }, []);

    const toggleBlock = async (user) => {
        try {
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
                user.isBlocked ? "User unblocked!" : "User blocked!"
            );

            loadUsers();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name?.toLowerCase().includes(search.toLowerCase()) ||
            user.email?.toLowerCase().includes(search.toLowerCase());

        const matchesRole =
            role === "all" || user.role === role;

        return matchesSearch && matchesRole;
    });

    if (loading) return <p>Loading users...</p>;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Manage Users
                </h2>
                <p className="mt-2 text-sm text-[#80675B]">
                    View and manage registered users.
                </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-11 flex-1 rounded-xl border border-[#EAD7C7] px-4 outline-none focus:border-[#C62828]"
                />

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
                            <tr key={user._id} className="border-t border-[#F0DDCD]">
                                <td className="p-4 font-semibold">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4 capitalize">{user.role}</td>
                                <td className="p-4">
                                    {user.isBlocked ? "Blocked" : "Active"}
                                </td>
                                <td className="p-4">
                                    <button
                                        onClick={() => toggleBlock(user)}
                                        className={`rounded-lg px-4 py-2 font-bold text-white ${
                                            user.isBlocked
                                                ? "bg-green-600 hover:bg-green-700"
                                                : "bg-red-600 hover:bg-red-700"
                                        }`}
                                    >
                                        {user.isBlocked ? "Unblock" : "Block"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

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