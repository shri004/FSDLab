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