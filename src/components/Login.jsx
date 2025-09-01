import { useState } from "react";   

const Login = (({onLogin})=>{
    const [username,setUsername] = useState("");
    const[password,setPassword] = useState("")

    const usernameinp =(e)=>{
        setUsername(e.target.value)
    }
    const passwordinp =(e)=>{
        setPassword(e.target.value)
    }
    
    const handlesubmit = async (e)=>{
        e.preventDefault();

        try{
        const apiurl ="http://localhost:4000/users"
        const response = await fetch(apiurl);
        const users = await response.json();

        const user = users.find((u)=>
             u.username === username && u.password === password
        )
        if(!user){
            alert("Invalid Credentials");
            return;
        }
        console.log("You Successfully Logged in :",user);
        onLogin(user)
    }
    catch(error){
        console.error("Error during login:", error);
    }

}
return(
    <div className="card container p-5 shadow-lg rounded-4 mt-5" style={{maxWidth:"400px"}}>
        <h3 className="card-title text-center mb-2"><span className="d-block">Welcome</span><span className="d-block">to Bug-Tracker</span></h3>
        <div className="card-body">
            <form onSubmit={handlesubmit}>
            <div className=" p-4 gap-3 d-flex flex-column">
            <h3 className="card-title mb-4">Login</h3>
            <input type="text" placeholder="Enter Your username" value={username} onChange={usernameinp} className="form-control mb-3" />
            <input type="password" placeholder="Enter Your Password" value={password} onChange={passwordinp} className="form-control mb-3" />
            <button type="submit" className="btn btn-primary">Login</button>
            </div>
            
        </form>
    </div>
    </div>

)
}
)

export default Login;