import { useEffect, useState } from "react";
import BugContext from "./bugcontext";


export const BugProvider = ({ children }) => {
  const [bugs, setBugs] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("");
  const[editid,setEditid] = useState(null);
  
const apiurl ="http://localhost:4000/bugs"

const  fetchbugs = async()=>{
    const response = await fetch(apiurl);
    const data = await response.json();
    setBugs(data);
}



const  createbugs = async(bug)=>{

    const response = await fetch(apiurl,{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(bug)
    })
    const data = await  response.json();
    setBugs([...bugs, data]);
}

const updatebugs = async (id,bug) =>{

    const response = await fetch(apiurl+`/${id}`,{
        method:'PUT',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(bug)
    })
    const data = await response.json();
    setBugs(bugs.map((b) => (b.id === id? data : b)))

}


const  deletebugs = async(id)=>{

   await fetch(apiurl+`/${id}`,{
        method:'DELETE'
    })
    setBugs( bugs.filter((b)=> b.id !== id))
}

useEffect(()=>{
  fetchbugs();
},[])

  // const addBug = (bug) => {
  //   setBugs([...bugs, bug]);
  // };

  return (
    <BugContext.Provider value={{ bugs,setBugs, title, setTitle, desc, setDesc, priority, setPriority,editid,setEditid ,createbugs,updatebugs,deletebugs}}>
      {children}
    </BugContext.Provider>
  );
};
