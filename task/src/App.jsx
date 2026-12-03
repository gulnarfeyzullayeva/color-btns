import { useEffect, useState } from "react";
import "./App.css"

function App() {
    const colors = {
        Mavi: "#BFDBFE",
        Yaşıl: "#BBF7D0",
        Sarı: "#FEF08A",
        Çəhrayı: "#FBCFE8",
        Bənövşəyi: "#DDD6FE"
    };

    const [color, setColor] = useState("Mavi");
    const colorsArray = Object.entries(colors);

    useEffect(()=>{
        document.body.style.backgroundColor = colors[color];
    }, [color]);
  return (
    <div>
      {colorsArray.map(([name, code])=>(
        <button key={name} onClick={()=>(setColor(name))} style={{backgroundColor: code}}>{name}</button>
      ))}
      <p>Seçilmiş rəng: {color} {colors[color]}</p>
    </div>
  )
}

export default App