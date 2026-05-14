import "../styles/ContrastChecker.scss";

type Props = {
  hue: number;
};

const ContrastChecker = ({ hue }: Props) => {
  const color1 = `hsl(${hue}, 80%, 50%)`;
  const color2 = `hsl(${(hue + 180) % 360}, 80%, 50%)`;

  return (
    <section className="contrast-checker">
      <h2 className="contrast-checker__title">Figura Animada</h2>

      <div className="contrast-checker__scene">
        <div
          className="contrast-checker__shape"
          style={{
            background: `linear-gradient(135deg, ${color1}, ${color2})`,
          }}
        />
      </div>
    </section>
  );
};

export default ContrastChecker;