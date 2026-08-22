import React, { useMemo } from "react";

// A tiny deterministic random generator so the star layout
// doesn't reshuffle every time the component re-renders.
function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export default function StarfieldBackground() {
  // Layer 1: the scattered dot field
  const stars = useMemo(() => {
    const rand = seededRandom(42);
    return Array.from({ length: 140 }).map((_, i) => ({
      id: i,
      top: rand() * 100,
      left: rand() * 100,
      size: rand() * 2 + 1,
      delay: rand() * 4,
      duration: rand() * 3 + 2,
    }));
  }, []);

  // Layer 2: the floating sparkle stars
  const sparkles = useMemo(() => {
    const rand = seededRandom(7);
    return Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      top: rand() * 100,
      left: rand() * 100,
      size: rand() * 16 + 14,
      delay: rand() * 3,
      duration: rand() * 2 + 3,
    }));
  }, []);

  // Plain inline styles + a <style> block for keyframes —
  // no Tailwind classes anywhere, so this works in any React project.
  const containerStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    backgroundColor: "#0a0e1a",
    pointerEvents: "none",
    zIndex: -10,
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes floatSparkle {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-18px) rotate(15deg); opacity: 1; }
        }
        @keyframes blobPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>

      {/* Layer 1: scattered dots */}
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* Layer 2: floating sparkles */}
      {sparkles.map((sp) => (
        <svg
          key={sp.id}
          style={{
            position: "absolute",
            color: "#34d399",
            top: `${sp.top}%`,
            left: `${sp.left}%`,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animation: `floatSparkle ${sp.duration}s ease-in-out ${sp.delay}s infinite`,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" />
        </svg>
      ))}

      {/* Layer 3: ambient gradient blobs in opposite corners */}
      <div
        style={{
          position: "absolute",
          top: "-80px",
          right: "-80px",
          width: "384px",
          height: "384px",
          borderRadius: "50%",
          filter: "blur(80px)",
          opacity: 0.4,
          background: "linear-gradient(135deg, #2dd4bf 0%, #3b82f6 100%)",
          animation: "blobPulse 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-96px",
          left: "-96px",
          width: "384px",
          height: "384px",
          borderRadius: "50%",
          filter: "blur(80px)",
          opacity: 0.3,
          background: "linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)",
          animation: "blobPulse 7s ease-in-out infinite",
        }}
      />
    </div>
  );
}
