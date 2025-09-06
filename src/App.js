import { useState } from "react";
import "./App.css";

function App() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
     e.preventDefault();
     if(userName === "user" && password === "password"){
      setError("");
      setIsSubmitted(true);
     }
     else{
      setError("Invalid username or password");
      setIsSubmitted(false);
     }
  };
  return (
    <div className="App">
      <h1>Login Page</h1>
      {isSubmitted ? (
        <div>
        <p>Welcome , {userName}</p>
        <p className="success">LogIn Successfull</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            placeholder="username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <br />
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" placeholder="password" 
          value={password}
            onChange={(e) => setPassword(e.target.value)}
            required />
            <div>
          <button type="submit">Submit</button>
          </div>
        </form>
      )}
    </div>
  );
}

export default App;
