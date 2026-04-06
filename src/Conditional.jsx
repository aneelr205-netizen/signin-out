import React, { useState } from 'react'

export default function Conditional() {
  const [show, setShow] = useState(true)
  const [loggedIn, setLoggedIn] = useState(false)
  const [message, setMessage] = useState("")

  return (
    <div style={{ padding: "20px", backgroundColor: "skyblue" }}>
      <p>/ CONDITIONAL RENDERING /</p>

      <p>/ CONTENT /</p>

      <button onClick={() => setShow(prev => !prev)}>
        {show ? "show" : "Hide"}
      </button>
      {show && <p>Content....</p>}

      <p>/ LOGGEDIN /</p>

      <h2>{loggedIn ? "Welcome User" : "Please login"}</h2>
      <button onClick={() => setLoggedIn(prev => !prev)}>
        {loggedIn ? "Logout" : "Login"}
      </button>
      <br />
      <br />

      <p>/ MESSAGE /</p>

      <button onClick={() => setMessage("Success Action")}>Success</button>
      <br />
      <br />
      <button onClick={() => setMessage("Error Action")}>Error</button>
      <p>{message}</p>
    </div>
  )
}
