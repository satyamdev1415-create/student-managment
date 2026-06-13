import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const isLogin = localStorage.getItem("isLogin");

  const logout = () => {
    localStorage.removeItem("isLogin");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#222",
        color: "white",
      }}
    >
      <h2>Student Management</h2>

      <div>
        {!isLogin ? (
          <>
            <Link
              to="/"
              style={{ color: "white", marginRight: "15px" }}
            >
              Register
            </Link>

            <Link
              to="/login"
              style={{ color: "white" }}
            >
              Login
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/dashboard"
              style={{ color: "white", marginRight: "15px" }}
            >
              Dashboard
            </Link>

            <button onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;