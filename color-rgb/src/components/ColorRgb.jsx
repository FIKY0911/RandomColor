import { useState } from 'react'
import { formatRGBString, randomColorRGBValue } from '../utility/colorHelpers'

const ColorRgb = () => {
    const [color, setColor] = useState({ r: 0, g: 0, b: 0 })

    const handleColor =  () =>{
        const newColor = {
            r: randomColorRGBValue(),
            g: randomColorRGBValue(),
            b: randomColorRGBValue()
        }

        setColor(newColor)
    }

    const rgbString = formatRGBString(color)

return (
    <div className="color-rgb">
        <h1>React Only Generate RGB</h1>

        <div
          className="color-display"
          style={{ backgroundColor: rgbString }}
        ></div>

        <p><strong>Value:</strong><span className="color-value">{rgbString}</span></p>

        <button 
        onClick={handleColor}
        >
            Acak Warna
        </button>
    </div>
  )
}

export default ColorRgb
