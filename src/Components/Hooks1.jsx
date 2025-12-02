import { useState } from "react"

const Hooks1=()=>{
    const[name,setName]=useState("hello")
    return<>
    <div>
        <h2>Welcome{name}</h2>
    </div>
    
    </>

    
}
export default Hooks1
