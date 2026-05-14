import { useState } from "react";

// Importamos los componentes
import ColorHarmonizer from "./components/ColorHarmonizer";
import ContrastChecker from "./components/ContrastChecker";

// Importamos estilos globales si tienes uno
// import "./App.css";

function App() {
  // Estado principal del tono (Hue)
  // Empieza en 100 por defecto
  const [hue, setHue] = useState<number>(100);

  return (
    <div>
      {/* 
        Componente encargado de generar
        la armonía de colores
      */}
      <ColorHarmonizer
        hue={hue}
        setHue={setHue}
      />

      {/* 
        Componente encargado de revisar
        el contraste del color
      */}
      <ContrastChecker hue={hue} />
    </div>
  );
}

export default App;