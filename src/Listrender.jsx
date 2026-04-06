import React from 'react'
import './Listrender.css';

export default function Listrender() {
    const user = [{name: "Anil",Email:"Anil@gmail.com",id:"22020",title:"developer",city:"chennai"},
        {name: "rana",Email:"rana@gmail.com",id:"22023",title:"developer",city:"chennai"},
        {name: "nitish",Email:"nitish@gmail.com",id:"22025",title:"developer",city:"chennai"},
        {name: "vishnu",Email:"vishnu@gmail.com",id:"22026",title:"developer",city:"chennai"},
        {name: "krish",Email:"krish@gmail.com",id:"22035",title:"developer",city:"chennai"}]

    

  return (
    <div className= "list">
        {/* LIST RENDERING */}

       {user.map((person) => (
        <li key={person.id}>{person.id} , {person.name} , {person.Email}, {person.title} , {person.city}</li>
       ))}

    </div>
  )
}
