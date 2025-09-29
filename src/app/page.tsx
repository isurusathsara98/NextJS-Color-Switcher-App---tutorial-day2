import ColorSetter from "./Components/ColorSetter";
import GptColourSetter from "./Components/GptColourSetter";

export default function Home() {
  return (
    <div className="h-screen items-center justify-center">
      <ColorSetter />
      <GptColourSetter />
    </div>
  );
}
