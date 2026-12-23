
import React from "react";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  const openLetter = () => {
    navigate("/letter", { state: { playMusic: true } });
  };

  return (
    <div className="app">
      <div className="text-container">
        <div className="text">
          <Typewriter
            options={{
              strings: ["عامك سعيد يا رفيقة الروح ❤️"],
              autoStart: true,
              loop: true,
              delay: 100,
              deleteSpeed: 50,
            }}
          />
        </div>

        <button className="btn" onClick={openLetter}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;

