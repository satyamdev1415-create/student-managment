import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function Register(){

    const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
        "student",
        JSON.stringify(user)
    );

    alert("Registration Successfully");

    navigate("/login");
  };

  return(
    <div>
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
            <input
             type="text"
             placeholder="Name"
             onChange={(e) =>
              setUser({
               ...user,
               name: e.target.value
             })
             }
            />

            <br /><br />

             <input
              type="email"
              placeholder="Email"
              onChange={(e) =>
              setUser({
               ...user,
               email: e.target.value
             })
             }
            />
            <br /><br />

            <input
             type="password"
              placeholder="Password"
              onChange={(e) =>
               setUser({
                ...user,
                password: e.target.value
               })
              }
            />

            <br /><br />

            <button>
                Register
            </button>
        </form>
        <Link to="/login">
         Already Account?
        </Link>
    </div>
  );
} 
export default Register;