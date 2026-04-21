import { useState } from "react";
import {
  handleRandomColorHex,
  handleRandomColorRgb,
} from "../utility/colorHelpers";

const RandomColor = () => {
  const [typeColor, setTypeColor] = useState("rgb");
  const [color, setColor] = useState(`rgb(0, 0, 0)`);

  //   generate random color ketika typeColor berubah
  const handleModeChange = (mode) => {
    setTypeColor(mode);
    setColor(mode === "rgb" ? handleRandomColorRgb() : handleRandomColorHex());
  };

  return (
    <div className="container" style={{ background: color }}>
      <div className="controls">
        <button
          className={`mode-btn ${typeColor === "rgb" ? "active" : ""}`}
          onClick={() => handleModeChange("rgb")}>
          RGB Mode
        </button>
        <button
          className={`mode-btn ${typeColor === "hex" ? "active" : ""}`}
          onClick={() => handleModeChange("hex")}>
          HEX Mode
        </button>
      </div>
      <button
        className="generate-btn"
        onClick={() =>
          setColor(
            typeColor === "rgb"
              ? handleRandomColorRgb()
              : handleRandomColorHex(),
          )
        }>
        Generate Random Color
      </button>
      <h3 className="label">
        {typeColor === "rgb" ? "RGB Color" : "HEX Color"}
      </h3>
      <h1 className="color-value">{color}</h1>
    </div>
  );
};

export default RandomColor;
