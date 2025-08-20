import React from "react";
import Hello  from "./Hello";
function App() {
 const users=[
  {
    id:1,
    name:"krishna",
    age:25
  },
  {
    id:2,
    name:"rahul",
    age:25  
  },
  {
    id:3,
    name:"ramesh",
    age:25
  }

]

  return (
     <div className="App">
         <p>
          <Hello users={users}></Hello>
         </p>
     </div>
  )
}

export default App;
