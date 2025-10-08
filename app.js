import React, { useState } from "react";
import "./styles.css";
import Btn from "./react-component/button";
import Basket from "./react-component/basket";

const rightArrow = <h1>{"==>"}</h1>;
const leftArrow = <h1>{"<=="}</h1>;

function App() {
  const totalApples = 10;
  const [leftApple, setLeftApples] = useState(0);
  const [rightApple, setRightApples] = useState(totalApples);

  return (
    <div className="main">
  
      <div><Basket numbr={"1"} apples={leftApple} /></div>

     
      <div>
        <Btn
          direction={rightArrow}
          onClick={() => {
            console.log("clicked right");
            if (rightApple > 0) {
              setLeftApples(leftApple + 1);
              setRightApples(rightApple - 1);
            }
          }}
        />
      </div>

      
      <div>
        <Btn
          direction={leftArrow}
          onClick={() => {
            console.log("clicked left");
            if (leftApple > 0) {
              setLeftApples(leftApple - 1);
              setRightApples(rightApple + 1);
            }
          }}
        />
      </div>

      
      <div><Basket numbr={"2"} apples={rightApple} /></div>
    </div>
  );
}

export default App;
