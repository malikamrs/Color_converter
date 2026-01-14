import { useState, useEffect } from "react";
import "./HexRgb.css";

const isHex = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);

const hexToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r}, ${g}, ${b})`;
};

export default function HexRgbConverter() {
  const [hex, setHex] = useState("#");

  const ready = hex.length === 7;
  const ok = ready && isHex(hex);

  const bg = !ready ? "#34495e" : ok ? hex : "#e74c3c";
  const text = !ready ? "" : ok ? hexToRgb(hex) : "Ошибка!";

  useEffect(() => {
    document.body.style.backgroundColor = bg;
  }, [bg]);

  return (
    <div className="container" style={{ backgroundColor: bg }}>
      <label>
        <input
          type="text"
          className="color-input"
          placeholder="Введите код цвета..."
          value={hex}
          onChange={(e) => setHex(e.target.value.slice(0, 7))}
        />
      </label>

      {ready && <span className="result">{text}</span>}
    </div>
  );
}
