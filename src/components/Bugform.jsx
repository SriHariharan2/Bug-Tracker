import { useContext } from "react";
import BugContext from "./bugcontext";
import { v4 as uuidv4 } from "uuid";

const Bugform = () => {
    const {title,setTitle,desc,setDesc,priority,setPriority,editid,setEditid,updatebugs,createbugs} = useContext(BugContext);
    
const handlesubmit = async(e) =>{
    e.preventDefault();
    if(title.length < 5){
        alert("Enter at least 5 characters ");
        return;
    }
    if(desc.length < 10){
        alert("Enter at least 10 characters ");
        return;
    }

    if(editid !== null){
     const updatedBug = {title, desc, priority, fixed: false };
       await updatebugs(editid,updatedBug);
       setEditid(null)}
    else{
    const newone = {title,desc,priority,fixed:false};
    await createbugs(newone);
    }
    setTitle("");
    setDesc("");
    setPriority('');    
}

//for textinput validation
  const textinp =  (e) =>{

    
    setTitle(e.target.value)}
    

   const textdesc =  (e) =>{
   
    setDesc(e.target.value)}
   
  const inphigh = (e) =>
  {
    setPriority(e.target.value)  
  }

  const inplow = (e) =>
  {
    setPriority(e.target.value)  
  }



  return(
    <div>
      <div className="container mt-5">
        <div className=" p-3 card shadow-lg rounded-4">
          <div className="card-body">
             <h3 className=" cars-title mb-4">Add Your Bug</h3>
                  <form onSubmit={handlesubmit}>
                  <input value={title} type="text" id="title" placeholder="Enter the Title Of the Bug" className="form-control mb-3" onChange={textinp}/>
                  <input value={desc}type="text" id="desc" placeholder="Bug Description" className="form-control mb-3" onChange={textdesc}/>
                  <span>
                  <input type="radio" name="priority" id="high" value="High"  checked={priority=== 'High'} onChange={inphigh}/>
                  <label htmlFor="high"> HIGH </label>
                  <input type="radio" name="priority" id="Low" value="Low"checked={priority=== 'Low'} onChange={inplow}/>
                  <label htmlFor="Low"> LOW </label></span>
                  <div className="btn-div mt-3">
                    <button type="submit" id="btn">Add</button>
                  </div>
                </form>

               
          </div>
       </div>
    </div>
     <h2 className="mt-4">Bug List </h2>
  </div>)
}


export default Bugform