import React, { useState } from "react";

function AdminDashboard() {
    const [users, setUsers] = useState([
        { id: 1, name: "Rahul", email: "rahul@gmail.com", approved: false },
        { id: 2, name: "Priya", email: "priya@gmail.com", approved: true },
        { id: 3, name: "Amit", email: "amit@gmail.com", approved: false },
    ]);

    const approveUser = (id) => {
        setUsers(
            users.map((user) =>
                user.id === id ? { ...user, approved: true } : user
            )
        );
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>Admin Dashboard</h1>

            <table
                border="1"
                cellPadding="10"
                style={{ width: "100%", marginTop: "20px" }}
            >
                <thead>
                    <tr style={{ backgroundColor: "#f0f0f0" }}>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                {user.approved ? (
                                    <span style={{ color: "green" }}>Approved</span>
                                ) : (
                                    <span style={{ color: "red" }}>Pending</span>
                                )}
                            </td>
                            <td>
                                {!user.approved && (
                                    <button onClick={() => approveUser(user.id)}>
                                        Approve
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboard;