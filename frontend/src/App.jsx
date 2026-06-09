import { useState } from "react";
import axios from "axios";
import FileList from "./components/FileList";
import UploadFile from "./components/Upload";
import AuditScreen from "./components/AuditScreen";

function App() {

  const [activePage, setActivePage] = useState("dashboard");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
);

const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
);

  const [file, setFile] = useState(null);

  const loginUser = async () => {

    try {

    const response = await axios.post(
        "http://localhost:8080/api/login",
        {
            email,
            password
        }
    );

    if (response.data === "Login Success") {

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", email);

        setLoggedIn(true);
        setUsername(email);

    } else {

        alert("Invalid Email or Password");

    }

} catch (error) {

    console.error(error);
    alert("Login Failed");

}
  }

  const uploadFile = async () => {

    if (!file) {

      alert("Please select a file");
      return;

    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await axios.post(
        "http://localhost:8080/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert(response.data);

      window.location.reload();

    } catch (error) {

      console.error(error);
      alert("Upload Failed");

    }
  };

  if(loggedIn){

return(

<div className="container">

    <div className="header">

        <h1><h1>📁 OneDrive Document Manager</h1></h1>

        <h3>👤 Welcome, {username}</h3>

    </div>

    <div className="card">

        <h2>Upload Document</h2>

        <UploadFile />

    </div>

    <div className="card">

        <h2>My Documents</h2>

        <FileList />

    </div>
    
    <div className="card">

    <h2>Audit Logs</h2>

    <AuditScreen />

  </div>

    <center>

        <button
            className="logout-btn"
            onClick={()=>{
                localStorage.removeItem("loggedIn");
                localStorage.removeItem("username");

                setLoggedIn(false);
                setEmail("");
                setPassword("");
            }}
        >
            Logout
        </button>

    </center>

</div>

);
}

  return (
  <div className="container">

    <h1 className="title">
      📁 OneDrive Document Manager
    </h1>

    <div className="card">

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br />

      <button onClick={loginUser}>
        Login
      </button>

    </div>

  </div>
);
}

export default App;