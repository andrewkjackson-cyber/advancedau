import { useEffect, useRef } from "react";

type AutoplayBackgroundVideoProps = {
  src: string;
  className?: string;
};

const AutoplayBackgroundVideo = ({ src, className }: AutoplayBackgroundVideoProps) => {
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
        // Ignore autoplay rejections; observer below retries when visible.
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
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      className={className}
      onCanPlay={() => {
        void videoRef.current?.play().catch(() => {});
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};

export default AutoplayBackgroundVideo;
