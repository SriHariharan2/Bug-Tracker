const apiurl ="https://jsonplaceholder.typicode.com/posts/";


export const  getbugs = async()=>{
    const response = await fetch(apiurl);
    const data = await response.json();
    return data;
}

export const  createbugs = async(bug)=>{

    const response = await fetch(apiurl,{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(bug)
    })
    const data = await  response.json();
    return data;
}

export const updatebugs = async (bug,id) =>{

    const response = await fetch(apiurl+`${id}`,{
        method:'PUT',
        headers:{
            'Content-type':'application/json'
        },
        body:JSON.stringify(bug)
    })
    const data = await response.json();
    return data;

}


export const  deletebugs = async(id)=>{

    const response = await fetch(apiurl+`${id}`,{
        method:'DELETE'
    })
    const data = await response.json();
    return data;
}
