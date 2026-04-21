import { useState } from "react";
import { generateRandom } from "../utility/colorHelpers";

const RandomHexColor = () => {
    const [color, setColor] = useState("#000000");

    // Fungsi untuk menghasilkan warna hex acak dan memperbarui state
    const generateRandomHexColor = () => {
        const newColor = generateRandom()
        setColor(newColor)
    }

  return (
    <div className="container">
      <div className="card">
        <h1>Random Hex Color</h1>
        <div className="color-display" style={{ backgroundColor: color }}>
          <span className="hex-code">{color}</span>
        </div>
        <button className="generate-btn" onClick={generateRandomHexColor}>
          Generate New Color
        </button>
      </div>
    </div>
  )
}

export default RandomHexColor
