import React, { useEffect, useRef, useState } from "react";
import "./Meditation.css";

function Meditation({ audio, exit }) {
  const voiceRef = useRef(null);
  const fluteRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  // Play audio on mount
  useEffect(() => {
    const playAudio = () => {
      voiceRef.current?.play().catch((e) => console.log("Voice error:", e));
      fluteRef.current?.play().catch((e) => console.log("Flute error:", e));
    };

    // Try to play immediately
    playAudio();

    // Also play on first user interaction
    const handleClick = () => {
      playAudio();
      document.removeEventListener("click", handleClick);
    };
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="meditation-fullscreen">
      
      {/* Exit Button - HIGHEST Z-INDEX */}
      <button className="exit-btn-meditation" onClick={exit}>
        ← Exit Meditation
      </button>

      {/* Full Screen Krishna with Zoom Animation */}
      <div className="krishna-fullscreen-wrapper">
        {!imageError ? (
          <img
            src="/images/krishna.jpg"
            alt="Lord Krishna"
            className="krishna-fullscreen-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="krishna-fallback-full">
            <div className="om-large">ॐ</div>
            <p>Hare Krishna</p>
          </div>
        )}
        
        {/* Zoom overlay effect */}
        <div className="zoom-overlay"></div>
      </div>

      {/* Flute Animation Overlay */}
      <div className="flute-overlay">
        <div className="flute-animation">
          {/* Animated Flute */}
          <div className="flute-icon">
            <div className="flute-stick"></div>
            <div className="flute-notes">
              <span className="music-note n1">♪</span>
              <span className="music-note n2">♫</span>
              <span className="music-note n3">♪</span>
              <span className="music-note n4">♩</span>
              <span className="music-note n5">♬</span>
            </div>
          </div>
          
          {/* Sound waves from flute */}
          <div className="sound-waves">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* Meditation Text at Bottom */}
      <div className="meditation-text-bottom">
        <p className="meditation-guide">Close your eyes... breathe slowly... listen deeply...</p>
        <div className="breathing-circle-simple"></div>
      </div>

      {/* Audio Elements */}
      <audio ref={voiceRef} loop>
        <source src={audio} type="audio/mp3" />
      </audio>

      <audio ref={fluteRef} loop>
        <source src="/audio/flute.mp3" type="audio/mp3" />
      </audio>

    </div>
  );
}

export default Meditation;