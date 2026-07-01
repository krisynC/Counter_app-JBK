import React, { useState } from "react";
import Count from "./component/Count";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <Count count={ count } setCount={ setCount } />
  );
};

export default App;