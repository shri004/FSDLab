/** 
//Q.4 destructuring object, array, function

// Destructuring an Object
const student = {
    name: "Shrishti",
    age: 21,
    course: "MCA"
};

const { name, age, course } = student;

console.log("Object Destructuring:");
console.log(name);
console.log(age);
console.log(course);


// Destructuring an Array
const numbers = [10, 20, 30];

const [a, b, c] = numbers;

console.log("\nArray Destructuring:");
console.log(a);
console.log(b);
console.log(c);


// Destructuring in Function Parameter
function displayUser({username, email}) {
    console.log("\nFunction Parameter Destructuring:");
    console.log("Username:", username);
    console.log("Email:", email);
}

const user = {
    username: "ShrishtiY",
    email: "shrishti@gmail.com"
};

displayUser(user);



//Q.5 
console.log("Shrishti Batch:D ")
// Spread Operator Example
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log("Spread Operator:");
console.log(arr2);

// Rest Operator Example
function sum(...numbers) {
    let total = 0;
    for(let num of numbers){
        total += num;
    }
    return total;
}

console.log("\nRest Operator:");
console.log("Sum:", sum(10, 20, 30, 40));


Q.6  demonstrate props
App.js
import React from "react";
import Student from "./Student";

function App() {
  return (
    <div>
      <h2>Student Information</h2>
      <Student name="Shrishti" course="MCA" age="21" />
    </div>
  );
}

export default App;


Student.js 
// Student.js
import React from "react";

function Student(props) {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Course: {props.course}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

export default Student;

Q.7 Create react app displaying profile

App.js
import React from "react";
import Profile from "./Profile";

function App() {
  return (
    <div>
      <h2>User Profile</h2>
      <Profile />
    </div>
  );
}

export default App;

Profile.js

import React from "react";
import Avatar from "./Avatar";
import Bio from "./Bio";

function Profile() {
  return (
    <div>
      <Avatar />
      <Bio />
    </div>
  );
}

export default Profile;

Avatar.js

import React from "react";

function Avatar() {
  return (
    <div>
      <img src="/assets/avatarimg.jpg" alt="Profile" />
    </div>
  );
}

export default Avatar;

Bio.js
import React from "react";

function Bio() {
  return (
    <div>
      <h3>Name: Shrishti</h3>
      <p>Description: MCA student interested in web development.</p>
    </div>
  );
}

export default Bio;

Q.8 event handler to create button trigger showing sum of 2 numbers
App.js
import React from "react";

function App() {

  const addNumbers = () => {
    let a = 10;
    let b = 20;
    let sum = a + b;
    alert("Sum is: " + sum);
  };

  return (
    <div>
      <h2>Addition using Event Handling</h2>
      <button onClick={addNumbers}>Add Numbers</button>
    </div>
  );
}

export default App;

Q.9 To build a React application with a button that 
changes its text when clicked using an event handler.
App.js
import React, { useState } from "react";

function App() {
  const [text, setText] = useState("Click Me");

  const changeText = () => {
    setText("Button Clicked");
  };

  return (
    <div>
      <h2>Button Click Event</h2>
      <button onClick={changeText}>{text}</button>
    </div>
  );
}

export default App;

Q.10 To create a React component that adds a new item to an array and 
updates the displayed list when a button is clicked.
 App.js
 import React, { useState } from "react";
 
 function App() {
   const [items, setItems] = useState(["Apple", "Banana"]);
   const [newItem, setNewItem] = useState("");
 
   const addItem = () => {
     if (newItem !== "") {
       setItems([...items, newItem]);
       setNewItem("");
     }
   };
 
   return (
     <div>
       <h2>Shrishti 246</h2>
       <h2>Item List</h2>
 
       <input
         type="text"
         placeholder="Enter item"
         value={newItem}
         onChange={(e) => setNewItem(e.target.value)}
       />
 
       <button onClick={addItem}>Add Item</button>
 
       <ul>
         {items.map((item, index) => (
           <li key={index}>{item}</li>
         ))}
       </ul>
     </div>
   );
 }
 
 export default App;

 Q.11 To create a React component that toggles 
 between "ON" and "OFF" states using the useState hook.
App.js
 import React, { useState } from "react";
 
 function App() {
   const [status, setStatus] = useState("OFF");
 
   const toggleStatus = () => {
     if (status === "OFF") {
       setStatus("ON");
     } else {
       setStatus("OFF");
     }
   };
 
   return (
     <div>
       <h2>Toggle Switch</h2>
       <h3>Status: {status}</h3>
       <button onClick={toggleStatus}>Toggle</button>
     </div>
   );
 }
 
 export default App;

 Q.12 To develop a React form component that updates its state 
 based on user input and displays the entered value.

 app.js
 import React, { useState } from "react";
 
 function App() {
   const [inputValue, setInputValue] = useState("");
 
   const handleChange = (event) => {
     setInputValue(event.target.value);
   };
 
   return (
     <div>
 
       <h2>React Form Demonstration</h2>
       <h2>Shrishti 246</h2>
       <form>
         <input
           type="text"
           placeholder="Enter something"
           value={inputValue}
           onChange={handleChange}
         />
       </form>
 
       <h3>You entered: {inputValue}</h3>
     </div>
   );
 }
 
 export default App;

 Q.13 To create a React component that counts key presses using the useState hook.
App.js
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleKeyPress = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Shrishti 246</h2>
      <h2>Key Press Counter</h2>

      <div
        tabIndex="0"
        onKeyDown={handleKeyPress}
        style={{
          border: "2px solid black",
          padding: "20px",
          width: "300px"
        }}
      >
        Click here and press any key
      </div>

      <h3>Key Press Count: {count}</h3>
    </div>
  );
}

export default App;

Q.14 To create a React component that displays a counter 
and its multiple of 2 using useState and useEffect hooks.

import React, { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [double, setDouble] = useState(0);

  useEffect(() => {
    setDouble(count * 2);
  }, [count]);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Shrishti 246</h2>
      <h2>Counter Program</h2>

      <h3>Counter: {count}</h3>
      <h3>Multiple of 2: {double}</h3>

      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default App;

Q.15 To create a React component using createContext and useContext hooks 
to share user and role data between components.

app.js
import React, { createContext, useState } from "react";
import Component2 from "./Component2";

export const UserContext = createContext();

function App() {
  const [user] = useState("Shrishti");
  const [role] = useState("MCA Student");

  return (
    <UserContext.Provider value={{ user, role }}>
      <div>
        <h2>Hello, {user}</h2>
        <Component2 />
      </div>
    </UserContext.Provider>
  );
}

export default App;

//Component2.js
import React, { useContext } from "react";
import { UserContext } from "./App";
import Component3 from "./Component3";

function Component2() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h3>Welcome {user}</h3>
      <Component3 />
    </div>
  );
}

export default Component2;

//Component3.js
import React, { useContext } from "react";
import { UserContext } from "./App";

function Component3() {
  const { role } = useContext(UserContext);

  return (
    <div>
      <p>User Role: {role}</p>
    </div>
  );
}

export default Component3;

Q.16  To create a Contact React application using React Router for navigation between pages.

install this : npm install react-router-dom

App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";

function App() {
  return (
    <Router>
      <div>
        <h2>React Router Example</h2>

        <nav>
          <Link to="/">Home</Link> | 
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

Home.js
import React from "react";

function Home() {
  return (
    <div>
      <h3>Home Page</h3>
      <p>Welcome to the Home page.</p>
    </div>
  );
}

export default Home;

Contact.js
import React from "react";

function Contact() {
  return (
    <div>
      <h3>Contact Page</h3>
      <p>Email: contact@example.com</p>
      <p>Phone: 1234567890</p>
    </div>
  );
}

export default Contact;

Q.17 Create todo app: 
refer the original app.js n components linked to it

**/