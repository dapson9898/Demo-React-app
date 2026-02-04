import React, { useState } from "react"
import Button from "./components/Button"



const App = ()=>{
  const [first, setfirst] = useState(0)
  const [name, setname] = useState("Yinka")
  const [firstname, setfirstname] = useState("")
  const [lastname, setlastname] = useState("")
  const [image, setimage] = useState("")
  const [users, setusers] = useState([])
  const [editindex, seteditindex] = useState()

  const inputChange = (event)=>{
    console.log(event.target.value)
    setfirstname(event.target.value)
  }

  const updateUsers = ()=>{
    let userdata={firstname, lastname, image}
    setusers([...users, userdata])
    console.log(users);
  }

  const deleteUser = (index)=>{
    let usersCopy = [...users]
    usersCopy.splice(index, 1)
    setusers(usersCopy)
  }

  const editUser=(index)=>{
    let usersCopy = [...users]
    let userdata = {firstname, lastname, image}
    usersCopy.splice(index,1,userdata)
    setusers(usersCopy)
  }

  return(
    <div>
      <h1>This is my first React App.</h1>

      <Button title= "Buy me"></Button>
      <button onClick={()=>setfirst(first + 1)}>{first}</button>
      <button onClick={()=>setname("Josh")}>{name}</button>

      <input type="text" placeholder="Firstname" onChange={(event)=>inputChange(event)}/>
      <input type="text" placeholder="Lastname" onChange={(event)=>setlastname(event.target.value)}/>
      <input type="text" placeholder="Image" onChange={(event)=> setimage(event.target.value)}/>

      <button onClick={()=>updateUsers()}>Submit</button>
      <div className="d-flex flex-wrap gap-3">
      {users.map((user, index)=>(
        <div className="card" style={{width: "18rem"}} key={index}>
          <img src={user.image} className="card-img-top" alt="..."/>
          <div className="card-body">
            <h5 className="card-title">{user.firstname}</h5>
            <p className="card-text">{user.firstname + " " + user.lastname}</p>
            <a href="#" className="btn btn-primary">Go somewhere</a>
            <div>
              <button className="btn btn-success m-3" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={()=>seteditindex(index)}>Edit</button>
              <button className="btn btn-danger" onClick={()=>deleteUser(index)}>Delete</button>
            </div>
          </div>
          </div>
      ))
    }
    </div>


    <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <input type="text" placeholder="Firstname" onChange={(event)=>inputChange(event)}/>
            <input type="text" placeholder="Lastname" onChange={(event)=>setlastname(event.target.value)}/>
            <input type="text" placeholder="Image" onChange={(event)=> setimage(event.target.value)}/>

          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={()=>editUser(editindex)}>Save changes</button>
          </div>
        </div>
      </div>
    </div>
    </div>


)
}
export default App
