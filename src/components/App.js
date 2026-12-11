import React, { useState } from "react";
import './../styles/App.css';

const App = () => {
  const [userName, setuserName] = useState("");

  return (
    <div>
        <h2>Enter your name:</h2>
        <input
        type="text"
        value={userName}
        onChange={(e) => setuserName(e.target.value)}
       />
        {userName.trim() !== "" && (
          <h3>Hello, {userName}!</h3>
        )}
    </div>
  );
}

export default App
