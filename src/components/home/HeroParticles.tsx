const particles = [
  { size: 6, top: "15%", left: "70%", duration: "7s", delay: "0s", color: "hsl(160 84% 39% / 0.3)" },
  { size: 4, top: "25%", left: "80%", duration: "9s", delay: "1s", color: "hsl(280 70% 55% / 0.25)" },
  { size: 8, top: "60%", left: "75%", duration: "11s", delay: "2s", color: "hsl(160 84% 39% / 0.2)" },
  { size: 3, top: "40%", left: "65%", duration: "8s", delay: "0.5s", color: "hsl(280 70% 55% / 0.3)" },
  { size: 5, top: "70%", left: "85%", duration: "10s", delay: "3s", color: "hsl(160 84% 39% / 0.25)" },
  { size: 10, top: "20%", left: "90%", duration: "12s", delay: "1.5s", color: "hsl(160 84% 39% / 0.15)" },
  { size: 4, top: "80%", left: "60%", duration: "9s", delay: "4s", color: "hsl(280 70% 55% / 0.2)" },
  { size: 6, top: "50%", left: "55%", duration: "8s", delay: "2.5s", color: "hsl(160 84% 39% / 0.2)" },
  { size: 3, top: "35%", left: "50%", duration: "10s", delay: "1s", color: "hsl(280 70% 55% / 0.15)" },
  { size: 7, top: "85%", left: "45%", duration: "11s", delay: "3.5s", color: "hsl(160 84% 39% / 0.2)" },
];

const HeroParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {particles.map((p, i) => (
      <div
        key={i}
        className="particle"
        style={{
          width: p.size,
          height: p.size,
          top: p.top,
          left: p.left,
          background: p.color,
          "--duration": p.duration,
          "--delay": p.delay,
        } as React.CSSProperties}
      />
    ))}
    {/* Molecular connection lines */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
      <line x1="70%" y1="15%" x2="80%" y2="25%" stroke="hsl(160, 84%, 39%)" strokeWidth="1" />
      <line x1="80%" y1="25%" x2="75%" y2="60%" stroke="hsl(160, 84%, 39%)" strokeWidth="1" />
      <line x1="65%" y1="40%" x2="75%" y2="60%" stroke="hsl(280, 70%, 55%)" strokeWidth="1" />
      <line x1="85%" y1="70%" x2="90%" y2="20%" stroke="hsl(160, 84%, 39%)" strokeWidth="1" />
    </svg>
  </div>
);

export default HeroParticles;
