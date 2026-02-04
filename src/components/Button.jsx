import React from 'react'

const Button = (props) => {
console.log(props);

  let shout = ()=>{
    alert("Shouting")
  }
  return (
    <div>
      <button style={{backgroundColor: "red"}} onClick={shout}>{props.title}</button>
    </div>
  )
}

export default Button
