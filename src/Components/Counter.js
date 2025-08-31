import { useEffect, useState } from "react"

export function Counter(){
    const [count,setCount]=useState(0)
    const increment=()=>{
        setCount(prev=>prev+1)
    }
    useEffect(()=>{
        document.addEventListener('mousedown',increment)
        return ()=>{document.removeEventListener('mousedown',increment)}
    },[])
    return(
        <div><h1>Counter:{count}</h1></div>
    )
}