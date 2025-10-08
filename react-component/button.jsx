import React from "react";

 function Btn({direction, onClick}) {
   return <button onClick={onClick}>
      {direction}
   </button>
}

export default Btn