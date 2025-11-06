import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log(username, email, password);
      axios.post("http://localhost:3001/register", {username, email, password})
      .then((res) => {
        console.log(res)
        navigate("/login");
      })
      .catch((err) => {
        console.log(err);
      });
    }
  return (
    <div>

    <form onSubmit={handleSubmit}>
    <div className="mb-3">
        <label htmlFor="username" className="form-label">
          username
        </label>
        <input
          type="username"
          className="form-control"
          id="username"
          name="email"
          onChange={(e) => setUsername(e.target.value)}

        />
        
      </div>
      <div className="mb-3">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          aria-describedby="emailHelp"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <div id="emailHelp" className="form-text">
          We'll never share your email with anyone else.
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          id="exampleCheck1"
        />
        <label className="form-check-label" htmlFor="exampleCheck1">
          Check me out
        </label>
      </div>

      <button type="submit" className="btn btn-primary">
        Signup
      </button>
     
    </form>
    <p>already have an account?</p>
      
        <Link to="/login"><button type="login" className="btn btn-primary">
        login
      </button></Link>
        
     
    </div>
  );
}
export default Signup;
