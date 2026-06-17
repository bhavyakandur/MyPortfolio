import { useState } from 'react';

export default function Avatar({ className = "w-48 h-48" }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative rounded-2xl overflow-hidden shadow-md border-4 border-slate-200/80 bg-white ${className}`}>
      {!imgFailed ? (
        <img
          src="Bhavya.jpg"
          alt="Bhavya Sree Kandur"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-all duration-300 transform hover:scale-105"
          referrerPolicy="no-referrer"
        />
      ) : (
        // High-fidelity fallback SVG Avatar showing a stylized B.Tech developer girl with dark hair & professional attire.
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full bg-slate-50 transition-all duration-300 transform hover:scale-105"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background circular graphic */}
          <circle cx="100" cy="100" r="100" fill="#f8fafc" />
          <circle cx="100" cy="100" r="85" fill="#f1f5f9" />
          
          {/* Ambient light glow behind */}
          <circle cx="100" cy="85" r="45" fill="#fee2e2" opacity="0.6" />
          <circle cx="120" cy="110" r="35" fill="#e0f2fe" opacity="0.5" />

          {/* Shoulders & Clothing */}
          <path d="M45 160 C 45 140, 60 125, 80 120 L 120 120 C 140 125, 155 140, 155 160 Z" fill="#1e293b" />
          {/* White and black striped details matching her casual photo */}
          <path d="M51 150 C 51 146, 56 142, 60 140 L 140 140 C 144 142, 149 146, 149 150" stroke="#ffffff" strokeWidth="4" fill="none" />
          <path d="M57 158 C 57 155, 62 152, 66 150 L 134 150 C 138 152, 143 155, 143 158" stroke="#ffffff" strokeWidth="4" fill="none" strokeDasharray="6 3" />
          <path d="M47 165 C 47 163, 51 161, 55 160 L 145 160 C 149 161, 153 163, 153 165" stroke="#ffffff" strokeWidth="4" fill="none" />

          {/* Neck */}
          <rect x="88" y="100" width="24" height="25" rx="3" fill="#fcd34d" />
          {/* Shadow on neck */}
          <path d="M88 108 L 112 108 L 100 120 Z" fill="#f59e0b" opacity="0.3" />

          {/* Head & Ears */}
          <circle cx="100" cy="78" r="32" fill="#fde047" /> {/* Warm skin tone face */}
          <circle cx="66" cy="80" r="6" fill="#fcd34d" /> {/* Left ear */}
          <circle cx="134" cy="80" r="6" fill="#fcd34d" /> {/* Right ear */}

          {/* Elegant Dark Hair matching her hair style */}
          {/* Back hair */}
          <path d="M 58 75 C 50 110, 65 140, 72 145 C 75 125, 70 85, 70 80 Z" fill="#0f172a" />
          <path d="M 142 75 C 150 110, 135 140, 128 145 C 125 125, 130 85, 130 80 Z" fill="#0f172a" />
          {/* Top hair dome */}
          <path d="M58 80 C 58 40, 142 40, 142 80 C 142 72, 138 52, 100 52 C 62 52, 58 72, 58 80 Z" fill="#0f172a" />
          {/* Elegant bangs/front hair locks sweeping to the side */}
          <path d="M 58 75 Q 85 55, 105 70 Q 75 75, 58 85 Z" fill="#1e293b" />
          <path d="M 142 75 Q 115 55, 95 70 Q 125 75, 142 85 Z" fill="#1e293b" />

          {/* Cute glasses */}
          <rect x="76" y="70" width="20" height="14" rx="3" stroke="#e11d48" strokeWidth="2.5" fill="none" />
          <rect x="104" y="70" width="20" height="14" rx="3" stroke="#e11d48" strokeWidth="2.5" fill="none" />
          <line x1="96" y1="77" x2="104" y2="77" stroke="#e11d48" strokeWidth="3" />
          <line x1="68" y1="73" x2="76" y2="74" stroke="#e11d48" strokeWidth="2" />
          <line x1="124" y1="74" x2="132" y2="73" stroke="#e11d48" strokeWidth="2" />

          {/* Eyes (behind glasses, subtle) */}
          <circle cx="86" cy="77" r="1.5" fill="#1e293b" />
          <circle cx="114" cy="77" r="1.5" fill="#1e293b" />

          {/* Soft Friendly Smile */}
          <path d="M 94 92 Q 100 97, 106 92" stroke="#b45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Subtle blush */}
          <circle cx="78" cy="85" r="4" fill="#f43f5e" opacity="0.25" />
          <circle cx="122" cy="85" r="4" fill="#f43f5e" opacity="0.25" />

          {/* Decorative code tag */}
          <g transform="translate(142, 125)">
            <rect width="42" height="18" rx="4" fill="#10b981" />
            <text x="21" y="12" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&lt;CODING&gt;</text>
          </g>
        </svg>
      )}
    </div>
  );
}
