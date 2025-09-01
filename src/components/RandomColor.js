import { useState } from "react";

export default function RandomColor() {
  const [type, setType] = useState("hex");
  const [color, setColor] = useState("#000000");
  function hexMethod(){
    setType ("hex");
  }
  function rgbMethod() {
    setType("rgb");
  }
  function generateColor() {
   
    if (type === "hex") {
      const hex = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
      setColor(hex);
    } else {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      const rgb = `rgb(${r}, ${g}, ${b})`;
      setColor(rgb);
    
  }
    
  }
  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      background: color
    }}>
      <button onClick={()=> hexMethod()}>Hex</button>
      <button onClick={()=>rgbMethod()}> RGB</button>
      {type === "hex" ? <button onClick={() => generateColor()}>Generate Random hex color</button>
        : <button onClick={()=> generateColor()}>Generate Random RGB color</button>
      }
     
      <p>{color}</p>
    </div>
  );
}
