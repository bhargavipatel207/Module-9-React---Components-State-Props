import { useState } from "react"
import "./Custom.css"
const StateExample = () => {
    // useState - hooks
    const [count,setCount] = useState(10)
    const [name,setName] = useState("ABCD")
    const [backgroundColor,setBackground]=useState("yellow")
    const addCount = ()=>{
      setCount(count+1)
    }
    const changeName =()=>{
       setName(prompt())
    }
const changeColor =()=>{
       setBackground("red");
    }
    const myStyle = {
      color:"blue",
      backgroundColor:"aqua"
    }
  return (
    <>
    <div>
      <h3 style={{color:"red",backgroundColor:"yellow",fontFamily:"Arial Black"}}>State Example</h3>
      <h4 style={myStyle}>Count is == {count}</h4>
      <h4>Name is - {name}</h4>
      <h3 style={{backgroundColor:backgroundColor}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum ducimus provident laboriosam, vitae accusamus modi quo sequi mollitia eius repellendus. Laborum aspernatur eum ducimus libero officiis a ipsam ab velit.</h3>
      <button onClick={addCount}>Add Counter</button>
      <button onClick={changeName}>changename</button>
      <button onClick={changeColor}>Change BackgroundColor</button>
      
    </div>
    <div className="box"></div>
    </>
  )
}

export default StateExample