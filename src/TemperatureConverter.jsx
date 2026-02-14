import { useState, useEffect } from "react";
import "./TemperatureConverter.css";

const units = ["Celsius", "Fahrenheit", "Kelvin"];

function convert(value, from, to) {
  if (from === to) return value;

  let celsius;

  if (from === "Celsius") {
    celsius = value;
  } else if (from === "Fahrenheit") {
    celsius = (value - 32) * (5 / 9);
  } else {
    celsius = value - 273.15;
  }

  if (to === "Celsius") return celsius;
  if (to === "Fahrenheit") return celsius * (9 / 5) + 32;
  if (to === "Kelvin") return celsius + 273.15;
}

export default function TemperatureConverter() {
  const [input, setInput] = useState("");
  const [fromUnit, setFromUnit] = useState("Celsius");
  const [toUnit, setToUnit] = useState("Fahrenheit");
  const [result, setResult] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (input === "" || isNaN(input)) {
      setResult("");
      return;
    }

    const converted = convert(parseFloat(input), fromUnit, toUnit);
    setResult(converted.toFixed(2));
  }, [input, fromUnit, toUnit]);

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const getIcon = () => {
    const value = parseFloat(result);
    if (isNaN(value)) return "🌡️";
    if (value <= 10) return "❄️";
    if (value >= 30) return "🔥";
    return "🌡️";
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">
        <div className="top-bar">
          <h2>Temperature Converter</h2>
          <button
            className="toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter value"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

      <div className="selectors">
  <select
    value={fromUnit}
    onChange={(e) => setFromUnit(e.target.value)}
  >
    {units.map((unit) => (
      <option key={unit}>{unit}</option>
    ))}
  </select>

  <button className="swap" onClick={swapUnits}>
    ⇄
  </button>

  <select
    value={toUnit}
    onChange={(e) => setToUnit(e.target.value)}
  >
    {units.map((unit) => (
      <option key={unit}>{unit}</option>
    ))}
  </select>
</div>
        <div className="result">
          {result && (
            <h3 className="animated">
              {getIcon()} {result} {toUnit}
            </h3>
          )}
        </div>

      </div>
    </div>
  );
}
