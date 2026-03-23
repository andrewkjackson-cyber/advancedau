import { useEffect, useRef } from "react";

type AutoplayBackgroundVideoProps = {
  src: string;
  mobileSrc?: string;
  className?: string;
};

const AutoplayBackgroundVideo = ({ src, mobileSrc, className }: AutoplayBackgroundVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");

    const attemptPlay = async () => {
      try {
        await video.play();
      } catch {
        // Ignore autoplay rejections; mobile uses animated image fallback instead.
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            void attemptPlay();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    void attemptPlay();

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {mobileSrc ? <img src={mobileSrc} alt="" aria-hidden="true" className={`${className} md:hidden`} /> : null}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        className={mobileSrc ? `${className} hidden md:block` : className}
        onCanPlay={() => {
          void videoRef.current?.play().catch(() => {});
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
    </>
  );
};

export default AutoplayBackgroundVideo;
