import { useContext } from "react";
import BugContext from "./bugcontext";

const Bugglist = () => {
    const {bugs,setEditid,setTitle,setDesc,setPriority,deletebugs}= useContext(BugContext);


const handleEdit = (bug) =>{
    setEditid(bug.id);
    setTitle(bug.title)
    setDesc(bug.desc);
    setPriority(bug.priority);
    
}


const handleDelete = async (id) =>{
    if(window.confirm("Are you sure you want to delete this bug?") ){
    await deletebugs(id);}
    }
const sortbugs = [...bugs].sort((a,b) =>{
    return a.priority === 'High' && b.priority === 'Low' ? -1:
     a.priority === 'Low' && b.priority === 'High' ? 1:0;
})

    return(
        <div>
            {bugs.length === 0 ?(<p>No Bug's Added</p>) :
            ( sortbugs.map((bug) => (
                
                <div key={bug.id} className="p-4 card  rounded-4 shadow mt-3">
                <div> 
                <h4 className="card-title">Bug Title : {bug.title}</h4>
                <h5 className="card-text">Bug Description : {bug.desc}</h5>
                <p>Priority : {bug.priority}</p>
                <p>BUG ID: {bug.id}</p>
                <button className="btn btn-secondary" onClick={()=>{handleEdit(bug)}}>Edit</button>
                <button className="btn btn-danger ms-3" onClick={()=>{handleDelete(bug.id)}}>Delete</button>
                </div>
                </div>
                )
            )
         ) }
        </div>
        )    
}

export default Bugglist;