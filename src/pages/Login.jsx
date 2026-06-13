import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login(){
    const [email, setEmail] = useState("");
    const [password , setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault;

        const student = JSON.parse(
            localStorage.getItem("student")
        );

        if (
            email === student.email && 
            password === student.password
        ){
            localStorage.setItem("isLogin", true);

            navigate("/dashboard");
        }
        else {
            alert("Invalid candidates");
        }

    }; 

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleLogin}>

                <input type="email" placeholder="Email" onChange={(e)=> setEmail(e.target.value)}/>

                <br /><br />

                <input type="password" placeholder="password" onChange={(e)=> setPassword(e.target.value)}/>

                <br /><br />

                <button>
                    Login
                </button>
            </form>

            <Link to="/">Create Account</Link>

        </div>
    );
}

export default Login;