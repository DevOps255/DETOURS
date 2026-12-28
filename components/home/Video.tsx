"use client";
import { useRef, useState } from "react";

export const Video = () => {
  const [lecture, setLecture] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const jouer = () => { const v = video.current!; v.paused ? v.play() : v.pause(); setLecture(!v.paused); };

  return (
    <section className="video section">
      <h2 className="section__title">En vidéo</h2>
      <div className="video__container container"><p className="video__description">Un aperçu avant de partir.</p>
        <div className="video__content">
          <video ref={video} src="/video/video.mp4" onEnded={() => setLecture(false)} />
          <button className="button button--flex video__button" onClick={jouer} aria-label="Lire ou mettre en pause"><i className={`ri-${lecture ? "pause" : "play"}-line video__button-icon`} /></button>
        </div>
      </div>
    </section>
  );
};
