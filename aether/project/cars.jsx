// AETHER — Car silhouette SVGs
// Stylized side-view luxury cars with pearl gradients and coral wheels.
// Each variant has slightly different proportions so the fleet feels distinct.

const CarPaint = ({ id }) => (
  <defs>
    <linearGradient id={`paint-${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="35%" stopColor="#f5f3f0" />
      <stop offset="70%" stopColor="#e0d8db" />
      <stop offset="100%" stopColor="#bcb4c4" />
    </linearGradient>
    <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#c9c4d4" stopOpacity="0.85" />
      <stop offset="100%" stopColor="#a8b0be" stopOpacity="0.95" />
    </linearGradient>
    <radialGradient id={`brake-${id}`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ffd1cc" />
      <stop offset="40%" stopColor="#f4b5b0" />
      <stop offset="100%" stopColor="#d9645c" />
    </radialGradient>
    <linearGradient id={`wheel-${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f4b5b0" />
      <stop offset="100%" stopColor="#d9645c" />
    </linearGradient>
    <linearGradient id={`underglow-${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d9645c" stopOpacity="0" />
      <stop offset="100%" stopColor="#d9645c" stopOpacity="0.55" />
    </linearGradient>
  </defs>
);

// A: Halcyon — long GT silhouette
const ShapeA = ({ id }) => (
  <g>
    {/* underglow */}
    <ellipse cx="500" cy="195" rx="380" ry="14" fill={`url(#underglow-${id})`} opacity="0.6" />
    {/* body */}
    <path
      d="M 120 180
         Q 150 140 230 130
         Q 290 92 410 88
         Q 540 82 640 96
         Q 720 108 770 130
         Q 830 138 870 152
         Q 890 160 880 180
         L 120 180 Z"
      fill={`url(#paint-${id})`}
    />
    {/* roof shadow / belt line */}
    <path
      d="M 250 132 Q 330 100 460 96 Q 600 92 700 110 Q 740 118 760 130 L 250 132 Z"
      fill={`url(#glass-${id})`}
      opacity="0.85"
    />
    {/* highlight along door */}
    <path d="M 200 168 L 820 168" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    {/* brake light */}
    <rect x="858" y="148" width="18" height="6" rx="2" fill={`url(#brake-${id})`} />
    {/* headlight */}
    <ellipse cx="138" cy="158" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    {/* wheels */}
    <circle cx="270" cy="184" r="36" fill="#3a3340" />
    <circle cx="270" cy="184" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="270" cy="184" r="6" fill="#3a3340" />
    <circle cx="730" cy="184" r="36" fill="#3a3340" />
    <circle cx="730" cy="184" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="730" cy="184" r="6" fill="#3a3340" />
  </g>
);

// B: Cirrus — coupe, taller cabin
const ShapeB = ({ id }) => (
  <g>
    <ellipse cx="500" cy="195" rx="360" ry="14" fill={`url(#underglow-${id})`} opacity="0.6" />
    <path
      d="M 140 182
         Q 170 152 240 142
         Q 310 80 460 76
         Q 600 74 680 100
         Q 760 116 830 140
         Q 870 152 870 182
         L 140 182 Z"
      fill={`url(#paint-${id})`}
    />
    <path
      d="M 260 144 Q 330 92 470 86 Q 600 84 670 110 Q 720 124 750 140 L 260 142 Z"
      fill={`url(#glass-${id})`}
      opacity="0.85"
    />
    <path d="M 220 170 L 820 170" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    <rect x="852" y="150" width="20" height="7" rx="2" fill={`url(#brake-${id})`} />
    <ellipse cx="156" cy="162" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    <circle cx="285" cy="186" r="34" fill="#3a3340" />
    <circle cx="285" cy="186" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="285" cy="186" r="5" fill="#3a3340" />
    <circle cx="725" cy="186" r="34" fill="#3a3340" />
    <circle cx="725" cy="186" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="725" cy="186" r="5" fill="#3a3340" />
  </g>
);

// C: Vesper — wedge supercar, low and aggressive
const ShapeC = ({ id }) => (
  <g>
    <ellipse cx="500" cy="195" rx="400" ry="14" fill={`url(#underglow-${id})`} opacity="0.65" />
    <path
      d="M 100 184
         Q 130 168 200 160
         Q 260 116 380 110
         Q 520 104 640 118
         Q 760 130 860 156
         Q 900 168 890 184
         L 100 184 Z"
      fill={`url(#paint-${id})`}
    />
    <path
      d="M 230 160 Q 320 124 460 120 Q 600 118 700 134 Q 760 144 800 156 L 230 158 Z"
      fill={`url(#glass-${id})`}
      opacity="0.9"
    />
    <path d="M 180 174 L 850 174" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    <rect x="868" y="156" width="20" height="6" rx="2" fill={`url(#brake-${id})`} />
    <ellipse cx="118" cy="166" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    <circle cx="280" cy="186" r="36" fill="#3a3340" />
    <circle cx="280" cy="186" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="280" cy="186" r="6" fill="#3a3340" />
    <circle cx="740" cy="186" r="36" fill="#3a3340" />
    <circle cx="740" cy="186" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="740" cy="186" r="6" fill="#3a3340" />
  </g>
);

// D: Lumen — convertible, very low cabin
const ShapeD = ({ id }) => (
  <g>
    <ellipse cx="500" cy="195" rx="380" ry="14" fill={`url(#underglow-${id})`} opacity="0.6" />
    <path
      d="M 120 182
         Q 160 156 240 148
         Q 320 124 440 118
         Q 580 114 680 132
         Q 770 144 840 162
         Q 880 172 875 184
         L 120 184 Z"
      fill={`url(#paint-${id})`}
    />
    {/* tonneau / no roof */}
    <path d="M 280 150 Q 380 138 520 134 Q 620 132 700 142 L 700 152 Q 600 144 480 146 Q 360 148 280 158 Z"
      fill="#3a3340" opacity="0.85" />
    <path d="M 200 172 L 830 172" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    <rect x="848" y="156" width="22" height="6" rx="2" fill={`url(#brake-${id})`} />
    <ellipse cx="138" cy="166" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    <circle cx="290" cy="184" r="34" fill="#3a3340" />
    <circle cx="290" cy="184" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="290" cy="184" r="5" fill="#3a3340" />
    <circle cx="720" cy="184" r="34" fill="#3a3340" />
    <circle cx="720" cy="184" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="720" cy="184" r="5" fill="#3a3340" />
  </g>
);

// E: Seraph — sedan, longer cabin
const ShapeE = ({ id }) => (
  <g>
    <ellipse cx="500" cy="195" rx="370" ry="14" fill={`url(#underglow-${id})`} opacity="0.6" />
    <path
      d="M 130 184
         Q 160 154 240 144
         Q 290 100 380 92
         Q 520 86 640 92
         Q 740 96 800 116
         Q 850 128 870 152
         Q 880 168 870 184
         L 130 184 Z"
      fill={`url(#paint-${id})`}
    />
    <path
      d="M 260 146 Q 320 108 400 102 Q 540 98 640 106 Q 720 114 760 130 L 260 144 Z"
      fill={`url(#glass-${id})`}
      opacity="0.85"
    />
    <path d="M 210 170 L 820 170" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    <rect x="852" y="148" width="18" height="7" rx="2" fill={`url(#brake-${id})`} />
    <ellipse cx="148" cy="162" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    <circle cx="280" cy="186" r="34" fill="#3a3340" />
    <circle cx="280" cy="186" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="280" cy="186" r="5" fill="#3a3340" />
    <circle cx="720" cy="186" r="34" fill="#3a3340" />
    <circle cx="720" cy="186" r="26" fill={`url(#wheel-${id})`} />
    <circle cx="720" cy="186" r="5" fill="#3a3340" />
  </g>
);

// F: Aurora — shooting brake, tall rear
const ShapeF = ({ id }) => (
  <g>
    <ellipse cx="500" cy="195" rx="380" ry="14" fill={`url(#underglow-${id})`} opacity="0.6" />
    <path
      d="M 120 184
         Q 150 144 230 132
         Q 290 90 400 86
         Q 540 82 660 92
         Q 760 100 830 116
         Q 880 128 880 184
         L 120 184 Z"
      fill={`url(#paint-${id})`}
    />
    <path
      d="M 250 134 Q 320 96 440 92 Q 580 88 680 100 Q 760 110 800 124 L 250 132 Z"
      fill={`url(#glass-${id})`}
      opacity="0.85"
    />
    <path d="M 200 170 L 830 170" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
    <rect x="858" y="140" width="18" height="22" rx="2" fill={`url(#brake-${id})`} />
    <ellipse cx="138" cy="160" rx="14" ry="3" fill="#fff5d8" opacity="0.85" />
    <circle cx="270" cy="186" r="36" fill="#3a3340" />
    <circle cx="270" cy="186" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="270" cy="186" r="6" fill="#3a3340" />
    <circle cx="730" cy="186" r="36" fill="#3a3340" />
    <circle cx="730" cy="186" r="28" fill={`url(#wheel-${id})`} />
    <circle cx="730" cy="186" r="6" fill="#3a3340" />
  </g>
);

const CAR_SHAPES = { A: ShapeA, B: ShapeB, C: ShapeC, D: ShapeD, E: ShapeE, F: ShapeF };

function Car({ variant = 'A', mirror = true, id }) {
  const Shape = CAR_SHAPES[variant] || ShapeA;
  const uid = id || variant;
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <svg className="car-svg" viewBox="0 0 1000 220" preserveAspectRatio="xMidYMax meet">
        <CarPaint id={uid} />
        <Shape id={uid} />
      </svg>
      {mirror && (
        <div className="car-mirror" aria-hidden="true">
          <svg viewBox="0 0 1000 220" preserveAspectRatio="xMidYMax meet">
            <CarPaint id={`m-${uid}`} />
            <Shape id={`m-${uid}`} />
          </svg>
        </div>
      )}
      <div className="water-line" />
    </div>
  );
}

window.Car = Car;
