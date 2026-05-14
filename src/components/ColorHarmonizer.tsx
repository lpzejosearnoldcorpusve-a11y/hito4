import "../styles/ColorHarmonizer.scss";

type Props = {
  hue: number;
  setHue: (value: number) => void;
};

type ColorInfo = {
  name: string;
  hue: number;
};

const ColorHarmonizer = ({ hue, setHue }: Props) => {
  const colors: ColorInfo[] = [
    { name: "Base", hue: hue },
    { name: "Complementario", hue: (hue + 180) % 360 },
    { name: "Tríada A", hue: (hue + 120) % 360 },
    { name: "Tríada B", hue: (hue + 240) % 360 },
  ];

  return (
    <section className="color-harmonizer">
      <h1 className="color-harmonizer__title">
        Clase de Teoria del Color con React
      </h1>

      <input
        className="color-harmonizer__slider"
        type="range"
        min={0}
        max={360}
        value={hue}
        onChange={(e) => setHue(Number(e.target.value))}
      />

      <div className="color-harmonizer__grid">
        {colors.map((color) => (
          <div
            key={color.name}
            className="color-harmonizer__color-box"
            style={{ backgroundColor: `hsl(${color.hue}, 80%, 50%)` }}
          >
            {color.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ColorHarmonizer;