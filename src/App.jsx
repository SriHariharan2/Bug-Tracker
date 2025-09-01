import React, { use } from "react";
import { BugProvider } from "./components/BugProvider";
import Bugform from "./components/Bugform";
import Bugglist from "./components/Bugglist";
import Login from "./components/Login";
import { useState } from "react";

function App() {


  const [user,setuser] =useState(null);
  const handleLogout = () =>{
    setuser(null);
  }
  return (
<div>
    { (user === null) ? (
      <Login onLogin={setuser}/>
    ) :(

    <BugProvider>

      <header className="text-center mt-3">
        <h1>BUGG - APPLICATION</h1>
        <p>welcome {user.username}</p>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </header>
      <div className="container">
        <Bugform />
        <Bugglist />
      </div>
    </BugProvider>
    )
    } 
  </div>);
}

export default App;
