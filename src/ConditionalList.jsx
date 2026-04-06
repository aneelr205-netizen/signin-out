import React, { useState } from 'react'

export default function ConditionalList() {
  const [show, setShow] = useState(true);
  const [search, setSearch] = useState("");
  const [topStudents, setTopStudents] = useState(false);
  const students = [
    {id: 1, name: "sree", marks: 58},
    {id: 2, name: "nikhil", marks: 78},
    {id: 3, name: "akhil", marks: 35},
    {id: 4, name: "ram", marks: 40},
    {id: 5, name: "sam", marks: 62},
  ]

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter((s) => (topStudents ? s.marks > 40 : true));

  return (
    <div style={{ padding: "20px", backgroundColor:"brown" }}>
      / SHOW / HIDE /<br></br>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide List" : "Show List"} 
      </button><br></br>
       
       {show && (
        <input 
         type="text"
         placeholder="search students..."
         value={search}
         onChange={(e) => setSearch(e.target.value)}
        />
       )}<br></br>

       <button onClick={() => setTopStudents(!topStudents)}>
         {topStudents ? "Show All" : "Top Students (>40)"} <br></br>
       </button>

       {filteredStudents.length > 0 ? (
        <ul>
          {filteredStudents.map((students ) => (
            <li key={students.id}>
              {students.name} - {students.marks} marks
            </li>
          ))}
        </ul>
       ) : (
        <p> No Data Available </p>
       )}
    </div>
  );
};
