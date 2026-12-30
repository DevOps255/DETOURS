"use client";
import { useRef, useState } from "react";

const VIDEO_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export const Video = () => {
  const [lecture, setLecture] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const jouer = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (v.paused) {
        await v.play();
        setLecture(true);
      } else {
        v.pause();
        setLecture(false);
      }
    } catch (e) {
      console.warn("Erreur lors de la lecture de la vidéo :", e);
      setLecture(false);
    }
  };

  return (
    <section className="video section">
      <h2 className="section__title">En vidéo</h2>
      <div className="video__container container">
        <p className="video__description">Un aperçu avant de partir.</p>
        <div className="video__content">
          <video
            ref={videoRef}
            preload="metadata"
            playsInline
            onEnded={() => setLecture(false)}
          >
            <source src="/video/video.mp4" type="video/mp4" />
            <source src={VIDEO_URL} type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo.
          </video>
          <button className="button button--flex video__button" onClick={jouer} aria-label="Lire ou mettre en pause">
            <i className={`ri-${lecture ? "pause" : "play"}-line video__button-icon`} />
          </button>
        </div>
      </div>
    </section>
  );
};


