import { useState } from "react";

function App() {
  const [users, setUsers] = useState([
    { username: "admin", password: "admin123", role: "admin", approved: true }
  ]);

  const [currentUser, setCurrentUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const signup = () => {
    setUsers([
      ...users,
      { ...form, role: "user", approved: false }
    ]);
    alert("Signup successful! Wait for admin approval.");
    setIsLogin(true);
  };

  const login = () => {
    const user = users.find(
      u => u.username === form.username && u.password === form.password
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    if (!user.approved) {
      alert("Admin approval pending");
      return;
    }

    setCurrentUser(user);
  };

  const approveUser = (username) => {
    setUsers(users.map(u =>
      u.username === username ? { ...u, approved: true } : u
    ));
  };

  if (!currentUser) {
    return (
      <div className="box">
        <h2>{isLogin ? "Login" : "Signup"}</h2>

        <input name="username" placeholder="Username" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        {isLogin ? (
          <button onClick={login}>Login</button>
        ) : (
          <button onClick={signup}>Signup</button>
        )}

        <p onClick={() => setIsLogin(!isLogin)} className="link">
          {isLogin ? "Create account" : "Already have account?"}
        </p>
      </div>
    );
  }

  if (currentUser.role === "admin") {
    return (
      <div className="box">
        <h2>Admin Dashboard</h2>

        {users.filter(u => !u.approved).map(u => (
          <div key={u.username}>
            {u.username}
            <button onClick={() => approveUser(u.username)}>Approve</button>
          </div>
        ))}

        <button onClick={() => setCurrentUser(null)}>Logout</button>
      </div>
    );
  }

  return (
    <div className="box">
      <h2>User Dashboard</h2>
      <p>Welcome {currentUser.username}</p>
      <button onClick={() => setCurrentUser(null)}>Logout</button>
    </div>
  );
}

export default App;