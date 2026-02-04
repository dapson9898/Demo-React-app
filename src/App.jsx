import React, { useState } from "react"
import Button from "./components/Button"



const App = ()=>{
  const [first, setfirst] = useState(0)
  const [name, setname] = useState("Yinka")
  const [firstname, setfirstname] = useState("")
  const [lastname, setlastname] = useState("")
  const [image, setimage] = useState("")
  const [users, setusers] = useState([])

  const inputChange = (event)=>{
    console.log(event.target.value)
    setfirstname(event.target.value)
  }

  const updateUsers = ()=>{
    let userdata={firstname, lastname, image}
    setusers([...users, userdata])
    console.log(users);
  }

  return(
    <div>
      <h1>This is my first React App.</h1>

      {/* <Button></Button> */}
      <button onClick={()=>setfirst(first + 1)}>{first}</button>
      <button onClick={()=>setname("Josh")}>{name}</button>

      <input type="text" placeholder="Firstname" onChange={(event)=>inputChange(event)}/>
      <input type="text" placeholder="Lastname" onChange={(event)=>setlastname(event.target.value)}/>
      <input type="text" placeholder="Image" onChange={(event)=> setimage(event.target.value)}/>

      <button onClick={()=>updateUsers()}>Submit</button>
      {users.map((user, index)=>(
        <div key={index} className="d-flex flex-row flex-wrap gap-3">
        <div className="card" style={{width: "18rem"}}>
          <img src={user.image} className="card-img-top" alt="..."/>
          <div className="card-body">
            <h5 className="card-title">{user.firstname}</h5>
            <p className="card-text">{user.firstname + " " + user.lastname}</p>
            <a href="#" className="btn btn-primary">Go somewhere</a>
            <div>
              <button className="btn btn-success m-3">Edit</button>
              <button className="btn btn-danger">Delete</button>
            </div>
          </div>
          </div>
      </div>
      ))
      }
    </div>


)
}
export default App
