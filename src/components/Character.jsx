import { useState } from "react";

/**
 * Winking developer girl.
 * Uses /public/character.png if you add one (transparent PNG), otherwise draws a vector version.
 */
export default function Character({ className = "" }) {
  const [custom, setCustom] = useState(true);
  if (custom) return <img src="/character.png" alt="" className={className} draggable="false" onError={() => setCustom(false)} />;
  return (
    <svg className={className} viewBox="0 0 420 500" aria-hidden="true">
      <defs>
        <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6e4242" /><stop offset="1" stopColor="#2a1414" /></linearGradient>
        <linearGradient id="hoodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcc7ff" /><stop offset="1" stopColor="#7d91ee" /></linearGradient>
        <linearGradient id="skinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1e8" /><stop offset="1" stopColor="#f9d3c0" /></linearGradient>
        <radialGradient id="irisG" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#9a6544" /><stop offset=".55" stopColor="#4a2a1d" /><stop offset="1" stopColor="#1d0f0b" /></radialGradient>
        <radialGradient id="blushG"><stop offset="0" stopColor="#ff8fa3" stopOpacity=".75" /><stop offset="1" stopColor="#ff8fa3" stopOpacity="0" /></radialGradient>
        <filter id="shadowF" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#4f5fc4" floodOpacity=".22" /></filter>
      </defs>
      <g filter="url(#shadowF)">
        {/* hair behind */}
        <path d="M104 196C84 90 156 30 212 30C276 30 340 90 320 196C336 270 350 336 324 396C306 430 276 408 270 372L154 372C146 410 116 436 98 398C74 344 96 272 104 196Z" fill="url(#hairG)" />
        {/* left arm */}
        <path d="M126 314Q70 340 60 390" stroke="url(#hoodG)" strokeWidth="54" strokeLinecap="round" fill="none" />
        <ellipse cx="58" cy="396" rx="28" ry="12" fill="#7388e4" transform="rotate(-15 58 396)" /><circle cx="52" cy="420" r="16" fill="url(#skinG)" />
        {/* torso */}
        <path d="M116 302C150 278 270 278 304 302L330 412L90 412Z" fill="url(#hoodG)" />
        <path d="M150 330C146 360 148 390 150 408M270 330C274 360 272 390 270 408" stroke="#4f5ec8" strokeOpacity=".18" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M150 380H270L280 410H140Z" fill="#4f5ec8" opacity=".12" />
        <text x="210" y="376" textAnchor="middle" fontFamily="ui-monospace,Menlo,monospace" fontWeight="700" fontSize="32" fill="#f1f4ff">&lt;/&gt;</text>
        <rect x="90" y="404" width="240" height="14" rx="7" fill="#7388e4" />
        <path d="M104 416H316L304 500H214L210 442L206 500H116Z" fill="#ece2f6" />
        {/* right arm raised */}
        <path d="M292 316Q352 332 350 378" stroke="url(#hoodG)" strokeWidth="54" strokeLinecap="round" fill="none" />
        <path d="M350 378L336 288" stroke="url(#hoodG)" strokeWidth="48" strokeLinecap="round" fill="none" />
        <ellipse cx="336" cy="284" rx="27" ry="12" fill="#7388e4" transform="rotate(-8 336 284)" />
        <ellipse cx="334" cy="256" rx="22" ry="25" fill="url(#skinG)" />
        <circle cx="321" cy="272" r="9" fill="#f9d3c0" /><circle cx="334" cy="277" r="9" fill="#f9d3c0" /><circle cx="347" cy="272" r="9" fill="#f9d3c0" />
        <path d="M342 240L372 196" stroke="#fbd9c8" strokeWidth="16" strokeLinecap="round" /><path d="M322 242L312 212" stroke="#fbd9c8" strokeWidth="15" strokeLinecap="round" />
        {/* hood + neck */}
        <path d="M116 300C128 256 292 256 304 300C288 338 132 338 116 300Z" fill="#8497f0" />
        <ellipse cx="210" cy="290" rx="52" ry="16" fill="#4e5fc0" opacity=".5" />
        <path d="M190 258H230V296Q210 310 190 296Z" fill="#f2c4ae" />
        <path d="M130 304C152 298 182 308 194 334C168 336 140 326 130 304Z" fill="#a5b3fa" /><path d="M290 304C268 298 238 308 226 334C252 336 280 326 290 304Z" fill="#a5b3fa" />
        <path d="M186 330L184 350M234 330L236 350" stroke="#f1f4ff" strokeWidth="3.5" strokeLinecap="round" /><circle cx="184" cy="352" r="4" fill="#f1f4ff" /><circle cx="236" cy="352" r="4" fill="#f1f4ff" />
        {/* long front locks over shoulders */}
        <path d="M148 180C116 232 106 304 124 356C140 322 144 262 170 214Z" fill="url(#hairG)" /><path d="M272 180C304 232 314 304 296 356C280 322 276 262 250 214Z" fill="url(#hairG)" />
        {/* face */}
        <path d="M120 182C120 112 164 96 210 96C256 96 300 112 300 182C300 242 262 286 210 286C158 286 120 242 120 182Z" fill="url(#skinG)" />
        <ellipse cx="140" cy="236" rx="20" ry="12" fill="url(#blushG)" /><ellipse cx="280" cy="236" rx="20" ry="12" fill="url(#blushG)" />
        {/* eyes */}
        <ellipse cx="168" cy="206" rx="16" ry="21" fill="url(#irisG)" />
        <circle cx="161" cy="196" r="6.5" fill="#fff" /><circle cx="175" cy="214" r="3.2" fill="#fff" opacity=".9" />
        <path d="M148 200Q158 180 186 190" stroke="#241210" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M232 210Q252 190 272 208" stroke="#241210" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M270 205L280 199" stroke="#241210" strokeWidth="4" strokeLinecap="round" />
        <path d="M148 174Q166 162 188 172M232 172Q254 160 274 174" stroke="#5a3636" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <ellipse cx="210" cy="234" rx="3.5" ry="2.4" fill="#e7a28f" />
        <path d="M196 250Q212 272 232 248Q212 257 196 250Z" fill="#d9505e" /><path d="M206 260Q214 268 224 259Q214 263 206 260Z" fill="#ff8e98" />
        {/* hair cap + bangs */}
        <path d="M108 192C98 92 160 46 212 46C268 46 328 92 316 192C302 140 264 114 222 110C186 116 150 140 134 178C124 186 116 190 108 192Z" fill="url(#hairG)" />
        <path d="M150 88C176 62 228 54 266 70" stroke="#fff" strokeOpacity=".22" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M222 110C206 100 190 92 176 90" stroke="#1d0f0f" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
