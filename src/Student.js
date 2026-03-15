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