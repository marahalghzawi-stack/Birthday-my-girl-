
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <iframe
                title="Birthday song"
                width="1"
                height="1"
                src="https://www.youtube.com/embed/60rlboK94mE?autoplay=1&loop=1&playlist=60rlboK94mE"
                allow="autoplay; encrypted-media"
                style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
            />

            <div className="paper">
                <div className="letter">
                    <p>Hi, happy birthday!</p>

                    <p>
                        You’re so amazing. You’ve made it through another chapter of your life,
                        and I know you can do it because I believe in you. See? You did it!
                        I’m so proud of you. Please stay alive; we still need to catch up and
                        celebrate our birthdays in person. I miss you so much (and I hope you
                        feel the same way).
                    </p>

                    <p>
                        I hope we never run out of things to talk about, no matter how far life
                        takes us. I’ll always cherish our little friendship, and I can’t wait
                        until we get to make more memories together.
                    </p>

                    <p>
                        Once again, enjoy your new journey. I hope Allah blesses you and fills
                        every second of your life with happiness.
                    </p>

                    <p style={{ textAlign: "right" }}>With love,</p>
                    <p style={{ textAlign: "right" }}>HR</p>
                </div>
            </div>

            <div className="title">
                <p>needs more?</p>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("/img/always-here.jpeg")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">always here</span>
                </button>

                <button className="img-button" onClick={() => openPopup("/img/dear-soul.jpeg")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">dear soul</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("/img/happy-letter.jpeg")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">happy</span>
                </button>

                <button className="img-button" onClick={() => openPopup("/img/until-we-meet.jpeg")}>
                    <img src="/img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">until we meet</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;

