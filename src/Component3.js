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