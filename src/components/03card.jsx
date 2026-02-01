import React from 'react'

const Card = (props) => {


  console.log(props.user,props.age);

  return (
    
  <div className="parent">
    
      <div className="card">
        <img id="imgname" src="https://images.unsplash.com/photo-1767727239273-5ed97a1986b4?q=80&w=1227&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></img>
        <h1>{props.user}</h1>
        <h2>Your age is {props.age}</h2>

        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>







    </div>


  )
}

export default Card