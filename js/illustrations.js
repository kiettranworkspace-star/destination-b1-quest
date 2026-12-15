// Destination B1 Quest — Animated SVG Mascot Characters & Scene Illustrations
// Brings lively Duolingo-style visual storytelling to every single tab

export function getHeroCharacterSvg(type = 'bino') {
  const svgs = {
    // 1. Bino — The Cheerful Green Study Owl (Daily Path)
    bino: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="bino-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#86efac" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#58cc02" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="70" cy="74" r="60" fill="url(#bino-glow)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Sparkles -->
        <path class="char-sparkle" d="M22 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFC800"/>
        <path class="char-sparkle delay-1" d="M118 24l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#38BDF8"/>
        <!-- Ears -->
        <path d="M36 44L47 22L60 40Z" fill="#46A302"/>
        <path d="M104 44L93 22L80 40Z" fill="#46A302"/>
        <!-- Body -->
        <rect x="30" y="34" width="80" height="86" rx="40" fill="#58CC02"/>
        <!-- Belly -->
        <ellipse cx="70" cy="96" rx="25" ry="20" fill="#BEF264"/>
        <path d="M58 92c4 4 8 4 12 0M70 92c4 4 8 4 12 0" stroke="#46A302" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
        <!-- Waving Wing -->
        <path class="char-wing" d="M20 72c-8-10-4-24 10-20l6 24c-6 6-12 2-16-4z" fill="#46A302"/>
        <path d="M112 68c10 6 12 20 2 26l-8-14 6-12z" fill="#46A302"/>
        <!-- Eyes -->
        <circle cx="53" cy="64" r="15" fill="#FFFFFF"/>
        <circle cx="87" cy="64" r="15" fill="#FFFFFF"/>
        <g class="char-eyes">
          <circle cx="56" cy="64" r="7.5" fill="#1E293B"/>
          <circle cx="90" cy="64" r="7.5" fill="#1E293B"/>
          <circle cx="58.5" cy="61" r="2.8" fill="#FFFFFF"/>
          <circle cx="92.5" cy="61" r="2.8" fill="#FFFFFF"/>
        </g>
        <!-- Beak & Cheeks -->
        <ellipse cx="39" cy="76" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75"/>
        <ellipse cx="101" cy="76" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75"/>
        <path d="M64 73h12l-6 9z" fill="#FF9600"/>
        <!-- Feet -->
        <rect x="52" y="114" width="12" height="9" rx="4.5" fill="#FF9600"/>
        <rect x="76" y="114" width="12" height="9" rx="4.5" fill="#FF9600"/>
      </svg>
    `,

    // 2. Luna — Book Studio Scholar with Floating Book & Magnifier (PDF Book Study)
    luna: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="72" r="56" fill="rgba(99,102,241,0.16)"/>
        <ellipse cx="70" cy="126" rx="38" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Open Book Base -->
        <path d="M22 92c16-8 32-8 48 0v26c-16-8-32-8-48 0V92z" fill="#FFFFFF" stroke="#4F46E5" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M118 92c-16-8-32-8-48 0v26c16-8 32-8 48 0V92z" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="34" y1="98" x2="58" y2="101" stroke="#A5B4FC" stroke-width="3" stroke-linecap="round"/>
        <line x1="34" y1="106" x2="55" y2="109" stroke="#A5B4FC" stroke-width="3" stroke-linecap="round"/>
        <line x1="82" y1="101" x2="106" y2="98" stroke="#818CF8" stroke-width="3" stroke-linecap="round"/>
        <line x1="84" y1="109" x2="104" y2="106" stroke="#818CF8" stroke-width="3" stroke-linecap="round"/>
        <!-- Cute Scholar Character Head -->
        <circle cx="70" cy="58" r="28" fill="#FDE68A"/>
        <path d="M42 54c2-20 16-30 28-30s26 10 28 30c-8-7-18-10-28-10s-20 3-28 10z" fill="#4338CA"/>
        <!-- Glasses -->
        <circle cx="59" cy="60" r="9.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
        <circle cx="81" cy="60" r="9.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
        <line x1="68.5" y1="60" x2="71.5" y2="60" stroke="#1E293B" stroke-width="3"/>
        <g class="char-eyes">
          <circle cx="59" cy="60" r="4" fill="#1E293B"/>
          <circle cx="81" cy="60" r="4" fill="#1E293B"/>
          <circle cx="60.5" cy="58.5" r="1.4" fill="#FFFFFF"/>
          <circle cx="82.5" cy="58.5" r="1.4" fill="#FFFFFF"/>
        </g>
        <path d="M64 74c3.5 3.5 8.5 3.5 12 0" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
        <!-- Floating A+ Badge -->
        <g class="char-sparkle">
          <rect x="98" y="20" width="28" height="22" rx="8" fill="#58CC02"/>
          <text x="112" y="35" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900" font-family="Nunito,sans-serif">B1</text>
        </g>
        <path class="char-sparkle delay-1" d="M22 36l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#FFC800"/>
      </svg>
    `,

    // 3. Coach Max — American AI Speaking Coach with Headset & Live Soundwaves
    max: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="rgba(28,176,246,0.16)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Animated Soundwaves -->
        <path class="char-wave" d="M20 56c-5 8-5 20 0 28" stroke="#1CB0F6" stroke-width="4" stroke-linecap="round"/>
        <path class="char-wave delay-1" d="M12 48c-8 13-8 31 0 44" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
        <path class="char-wave" d="M120 56c5 8 5 20 0 28" stroke="#1CB0F6" stroke-width="4" stroke-linecap="round"/>
        <path class="char-wave delay-1" d="M128 48c8 13 8 31 0 44" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
        <!-- Shoulders -->
        <path d="M36 120c4-20 18-28 34-28s30 8 34 28H36z" fill="#0284C7"/>
        <path d="M58 92l12 14 12-14" fill="#FFFFFF"/>
        <!-- Headphone Band -->
        <path d="M38 62c0-20 14-34 32-34s32 14 32 34" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
        <!-- Face -->
        <circle cx="70" cy="64" r="27" fill="#FDBA74"/>
        <path d="M44 54c4-14 16-20 28-20 14 0 22 7 25 18-10-4-20-6-32-5-8 1-15 3-21 7z" fill="#1E293B"/>
        <!-- Headphone Cups -->
        <rect x="33" y="54" width="11" height="22" rx="5.5" fill="#1CB0F6" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="96" y="54" width="11" height="22" rx="5.5" fill="#1CB0F6" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Mic Boom -->
        <path d="M100 72c-4 10-14 13-24 12" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <circle cx="74" cy="84" r="4.5" fill="#58CC02"/>
        <!-- Eyes & Smile -->
        <g class="char-eyes">
          <circle cx="60" cy="64" r="4" fill="#1E293B"/>
          <circle cx="80" cy="64" r="4" fill="#1E293B"/>
          <circle cx="61.5" cy="62.5" r="1.4" fill="#FFFFFF"/>
          <circle cx="81.5" cy="62.5" r="1.4" fill="#FFFFFF"/>
        </g>
        <path d="M62 74c4 4 12 4 16 0" stroke="#7C2D12" stroke-width="3" stroke-linecap="round"/>
        <!-- US Badge -->
        <g class="char-sparkle">
          <rect x="88" y="18" width="34" height="20" rx="8" fill="#6366F1"/>
          <text x="105" y="32" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="900" font-family="Nunito,sans-serif">US 🎙️</text>
        </g>
      </svg>
    `,

    // 4. Flashy — Vocabulary Star Mascot holding Animated Flashcards
    flashy: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="rgba(255,200,0,0.18)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Back Cards -->
        <rect x="20" y="38" width="44" height="58" rx="12" transform="rotate(-14 20 38)" fill="#6366F1" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="78" y="28" width="44" height="58" rx="12" transform="rotate(14 78 28)" fill="#1CB0F6" stroke="#FFFFFF" stroke-width="3"/>
        <!-- Main Cute Star Character -->
        <path d="M70 26l12 24 27 4-19 19 5 27-25-13-25 13 5-27-19-19 27-4 12-24z" fill="#FFC800" stroke="#D99B00" stroke-width="3.5" stroke-linejoin="round"/>
        <g class="char-eyes">
          <circle cx="60" cy="64" r="4.5" fill="#1E293B"/>
          <circle cx="80" cy="64" r="4.5" fill="#1E293B"/>
          <circle cx="61.5" cy="62" r="1.6" fill="#FFFFFF"/>
          <circle cx="81.5" cy="62" r="1.6" fill="#FFFFFF"/>
        </g>
        <ellipse cx="52" cy="71" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.7"/>
        <ellipse cx="88" cy="71" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.7"/>
        <path d="M64 74c3.5 3.5 8.5 3.5 12 0" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <path class="char-sparkle" d="M26 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#58CC02"/>
        <path class="char-sparkle delay-1" d="M116 96l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#8B5CF6"/>
      </svg>
    `,

    // 5. Spark — Arcade Trophy & Lightning Hero (Mini-Game)
    spark: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="rgba(139,92,246,0.18)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Trophy Handles -->
        <path d="M40 44H26c0 18 8 28 20 30" stroke="#D99B00" stroke-width="7" stroke-linecap="round"/>
        <path d="M100 44h14c0 18-8 28-20 30" stroke="#D99B00" stroke-width="7" stroke-linecap="round"/>
        <!-- Trophy Cup -->
        <path d="M38 34h64v24c0 22-14 36-32 36S38 80 38 58V34z" fill="#FFC800" stroke="#D99B00" stroke-width="3.5"/>
        <rect x="61" y="92" width="18" height="16" fill="#F59E0B"/>
        <rect x="44" y="106" width="52" height="14" rx="7" fill="#6366F1"/>
        <!-- Cute Face on Trophy -->
        <g class="char-eyes">
          <circle cx="58" cy="60" r="4.5" fill="#1E293B"/>
          <circle cx="82" cy="60" r="4.5" fill="#1E293B"/>
          <circle cx="59.5" cy="58.2" r="1.5" fill="#FFFFFF"/>
          <circle cx="83.5" cy="58.2" r="1.5" fill="#FFFFFF"/>
        </g>
        <path d="M62 72c4 4.5 12 4.5 16 0" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
        <!-- Lightning Bolts -->
        <path class="char-sparkle" d="M106 16l-10 16h8l-6 14 14-18h-8l2-12z" fill="#58CC02"/>
        <path class="char-sparkle delay-1" d="M24 22l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#38BDF8"/>
      </svg>
    `,

    // 6. Doc Fix — Friendly Detective Owl with Magnifying Glass (Error Notebook)
    docfix: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="rgba(255,75,75,0.14)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Shield / Clipboard -->
        <rect x="34" y="28" width="66" height="88" rx="18" fill="#FFFFFF" stroke="#FF4B4B" stroke-width="4"/>
        <rect x="52" y="20" width="30" height="14" rx="7" fill="#FF4B4B"/>
        <!-- Check lines -->
        <circle cx="50" cy="54" r="6" fill="#58CC02"/>
        <path d="M47 54l2 2 4-4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="62" y1="54" x2="86" y2="54" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="74" r="6" fill="#FFC800"/>
        <line x1="62" y1="74" x2="82" y2="74" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="94" r="6" fill="#1CB0F6"/>
        <line x1="62" y1="94" x2="78" y2="94" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        <!-- Magnifying Glass -->
        <g class="char-wing">
          <circle cx="96" cy="84" r="20" fill="#E0F2FE" stroke="#1E293B" stroke-width="5"/>
          <path d="M90 84l4 4 9-9" stroke="#58CC02" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="110" y1="98" x2="124" y2="112" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
        </g>
        <path class="char-sparkle" d="M22 36l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#FFC800"/>
      </svg>
    `,

    // 7. Sage — Wise Owl with Graduation Cap & Lightbulb (100 Idioms Library)
    sage: `
      <svg class="char-svg char-float" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="72" r="56" fill="rgba(245,158,11,0.18)"/>
        <ellipse cx="70" cy="126" rx="34" ry="7" fill="rgba(15,23,42,0.14)"/>
        <!-- Body -->
        <rect x="34" y="42" width="72" height="78" rx="36" fill="#8B5CF6"/>
        <ellipse cx="70" cy="96" rx="22" ry="18" fill="#DDD6FE"/>
        <!-- Graduation Cap -->
        <polygon points="70,14 108,30 70,44 32,30" fill="#1E293B"/>
        <rect x="52" y="34" width="36" height="10" rx="4" fill="#334155"/>
        <line x1="104" y1="31" x2="104" y2="52" stroke="#FFC800" stroke-width="3" stroke-linecap="round"/>
        <circle cx="104" cy="54" r="4" fill="#FFC800"/>
        <!-- Eyes -->
        <circle cx="55" cy="68" r="13" fill="#FFFFFF"/>
        <circle cx="85" cy="68" r="13" fill="#FFFFFF"/>
        <g class="char-eyes">
          <circle cx="57" cy="68" r="6.5" fill="#1E293B"/>
          <circle cx="87" cy="68" r="6.5" fill="#1E293B"/>
          <circle cx="59" cy="65.5" r="2.2" fill="#FFFFFF"/>
          <circle cx="89" cy="65.5" r="2.2" fill="#FFFFFF"/>
        </g>
        <path d="M65 76h10l-5 8z" fill="#FFC800"/>
        <!-- Glowing Lightbulb -->
        <g class="char-sparkle">
          <circle cx="24" cy="48" r="11" fill="#FFC800"/>
          <rect x="20" y="58" width="8" height="5" rx="2" fill="#94A3B8"/>
          <path d="M24 31v-5M11 40l-4-3M37 40l4-3" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <rect x="54" y="114" width="11" height="8" rx="4" fill="#FF9600"/>
        <rect x="75" y="114" width="11" height="8" rx="4" fill="#FF9600"/>
      </svg>
    `
  };
  return svgs[type] || svgs.bino;
}

// Mini illustrated visual badges for Communication & Idiom cards so cards never feel like plain text
export function getSceneBadgeSvg(kind = 'daily') {
  const scenes = {
    daily: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#E0F2FE"/><circle cx="24" cy="20" r="9" fill="#FFC800"/><path d="M12 36c3-7 9-10 12-10s9 3 12 10" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/><path d="M24 6v3M36 12l2-2M12 12l-2-2" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    office: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#EEF2FF"/><rect x="10" y="16" width="28" height="20" rx="5" fill="#6366F1"/><path d="M18 16v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" stroke="#4338CA" stroke-width="3"/><rect x="21" y="23" width="6" height="4" rx="1.5" fill="#FFC800"/></svg>`,
    emotion: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#FFE4E6"/><path d="M24 37s-12-7.5-12-16a7 7 0 0 1 12-4.8A7 7 0 0 1 36 21c0 8.5-12 16-12 16z" fill="#FF4B4B"/><circle cx="19" cy="19" r="2" fill="#FFFFFF" opacity="0.7"/></svg>`,
    communication: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#ECFCCB"/><rect x="9" y="12" width="22" height="16" rx="7" fill="#58CC02"/><polygon points="15,28 15,34 22,28" fill="#58CC02"/><rect x="20" y="21" width="19" height="14" rx="6" fill="#1CB0F6"/><circle cx="26" cy="28" r="1.6" fill="#FFF"/><circle cx="30" cy="28" r="1.6" fill="#FFF"/><circle cx="34" cy="28" r="1.6" fill="#FFF"/></svg>`,
    effort: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#FEF9C3"/><path d="M26 8L13 26h10l-3 14 15-19H25l1-13z" fill="#F59E0B" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/></svg>`,
    time: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="14" fill="#F3E8FF"/><circle cx="24" cy="24" r="13" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3.5"/><path d="M24 17v7l5 3" stroke="#6D28D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  return scenes[kind] || scenes.daily;
}
