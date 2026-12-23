
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const location = useLocation();
    const [popupImage, setPopupImage] = useState(null);
    const [playMusic, setPlayMusic] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        if (location.state?.playMusic) {
            setPlayMusic(true);
        }
    }, [location.state]);

    const openPopup = (imageSrc) => setPopupImage(imageSrc);
    const closePopup = () => setPopupImage(null);

    return (
        <div className="app">
            <div style={{
                textAlign: "center",
                direction: "rtl",
                margin: "15px auto",
                width: "90%"
            }}>
                <p>أغنية صغيرة إلك ♡</p>

                <iframe
                    ref={audioRef}
                    title="Birthday song"
                    width="100%"
                    height="180"
                    src={playMusic
                        ? "https://www.youtube.com/embed/60rlboK94mE?autoplay=1&loop=1&playlist=60rlboK94mE&playsinline=1"
                        : "https://www.youtube.com/embed/60rlboK94mE?loop=1&playlist=60rlboK94mE&playsinline=1"
                    }
                    allow="autoplay; encrypted-media"
                    style={{ border: "none", borderRadius: "12px" }}
                />

                <button
                    className="btn"
                    onClick={() => setPlayMusic(true)}
                >
                    شغّلي الأغنية ♡
                </button>
            </div>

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

