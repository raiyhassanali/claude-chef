import "../App.css";
import chefGemini from "../assets/image.png";

export default function Header() {
  return (
    <>
      <header>
        <img src={chefGemini} alt="Gemini Chef " />
        <h1>Chef gemini</h1>
      </header>
    </>
  );
}
