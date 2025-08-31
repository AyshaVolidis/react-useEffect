import { useEffect, useState } from "react"

export function Ex2(){
    const [x,setX]=useState(0)
    const [y,setY]=useState(0)

    useEffect(()=>{
        document.addEventListener('mouseover',(e)=>{
            setX(e.pageX)
            setY(e.pageY)
        })
    },[])
    return(
        <div style={{background:x>window.innerWidth/2?"tomato":"blue",width:"500px",height:"500px"}}>
            I am Now On X:{x} and Y:{y}
        </div>
    )
}