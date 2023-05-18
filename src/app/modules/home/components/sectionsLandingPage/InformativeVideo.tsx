/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaPause, FaPlay } from "react-icons/fa";
import { TitleSection } from "../TitleSection";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export const SectionInformativeVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<any>(null);
  const {t} = useTranslation("InformativeVideo")

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="pb-14 pt-16 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title={t("title1")} />
              <TitleSection title={t("title2")} />
            </div>
          </div>
        </div>
        <div className="row justify-center">
          <div className="col md:col-10">
            <div className="min-h-[200px] md:min-h-[400px] w-full shadow-2xl bg-main flex justify-center items-center relative">
              <span className={`${isPlaying ? 'opacity-0' : 'opacity-100'} hover:opacity-100 transition-all duration-300 text-white text-8xl cursor-pointer z-20 absolute`} onClick={togglePlay}>
                {isPlaying ? <FaPause /> : <FaPlay />}
              </span>
              <video
                ref={videoRef}
                width="100%"
                height="100%"
                controls
                className={`${isPlaying ? 'opacity-100' : 'opacity-0'}`}
              >
                <source
                  src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="absolute"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
