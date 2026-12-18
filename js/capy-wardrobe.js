// The wardrobe uses the same 200×200 coordinate system as the accessory layer.
// Black regions cut out the original furniture, tools, paws and food.
const FIT = {
  laptop: ['M44 115 Q57 115 73 125 L101 136 Q128 130 165 108 Q171 132 171 169 L48 167 Q46 140 44 115Z','M0 122 L90 128 L93 184 H0Z M107 103 Q113 93 129 97 Q153 97 153 123 L139 138 L146 145 Q151 158 137 164 L107 166 L114 150 Q104 147 111 136 L120 129 Q103 124 107 103Z','translate(44 113) scale(1.27 .76)'],
  study: ['M53 106 Q69 115 100 120 Q126 116 166 101 Q172 125 174 159 Q156 171 118 160 Q87 154 56 154Z','M38 99 L54 102 L71 160 L58 171 L42 136Z M0 151 L26 155 L62 148 L109 156 L129 150 Q135 143 151 148 L176 167 L200 170 V200 H0Z','translate(53 106) scale(1.21 .73)'],
  camera: ['M44 114 Q72 132 111 128 Q138 122 167 110 Q171 143 173 198 H45 Q44 161 44 114Z','M0 104 Q37 108 72 107 Q83 101 96 108 L106 113 L106 146 Q125 145 134 157 L130 178 Q113 177 103 170 L18 174 L0 154Z','translate(44 113) scale(1.29 1.08)'],
  chef: ['M43 111 Q62 119 96 125 Q127 123 154 109 Q157 138 154 174 L43 174 Q43 146 43 111Z','M43 120 Q47 107 57 101 L65 87 L81 84 L83 103 L99 111 L104 116 L117 114 L121 132 L110 144 L112 153 L92 159 L79 144 L58 132 L50 143Z M0 174 H40 Q49 165 55 164 Q60 148 78 146 Q96 145 109 150 Q126 151 137 161 L156 176 H200 V200 H0Z','translate(43 111) scale(1.11 .79)']
};

// Different necklines and closures are drawn in the local frame of the cut.
const CUTS = {
  cardigan: ['M0 1 43 18 50 40 61 18 100 0 81 19 57 38 57 82H46V42L24 22Z','M20 32l13 11m-13 2 13 11m-13 2 13 11m38-35 13-10m-13 23 13-10m-13 23 13-10',[[52,54],[52,68]]],
  blazer: ['M24 1 45 45 30 33 35 24 22 20ZM69 1 51 46 72 27 63 25 76 15Z','m50 43-8 37m23-34 16-2',[[48,57]]],
  hoodie: ['M8 7Q45 30 90 5L75 28Q52 44 27 29Z','M43 31v18m15-18v18m-30 22 8-16h28l11 16Z'],
  polo: ['m18 8 32 11 30-11-12 22-18-9-12 9Z','M50 21v28',[[54,38]]],
  vest: ['m0 0 50 34 50-34-13 17-37 28-38-25Z','m20 38 8 6-8 6 8 6-8 6m61-24-8 6 8 6-8 6 8 6M51 43v37',[[52,58]]],
  quilt: ['M2 3 50 25 98 3 85 19 50 32 17 19Z','m0 35 46 45M12 24l56 56m0-52 32 34m-13-42 13 15M0 58l16 16m-16-2 46-46m-26 54 60-60m-35 60 55-55m-29 55 29-29'],
  tunic: ['m5 4 44 19 44-19-15 16-20 5-17 55H31l14-57-20-5Z','m69 42 6 5-6 5-6-5Zm10 13 7 5-7 6-6-6Z'],
  baseball: ['m0 3 40 20 5 57h12l4-57 39-20-8 15-27 13-4 49H41l-5-49L9 18Z','M18 35v42m11-37v37m43-37v37m12-43v43',[[50,51]]],
  field: ['m18 4 32 17 29-17-9 26-20-7-20 7Z','M50 23v59m-31-42h20v18H20Zm43 0h20v18H62ZM20 47l9 4 10-4m24 0 9 4 10-4'],
  sailor: ['m8 4 41 23L93 3 75 27 51 46 25 26Z','m21 15 29 20 30-21m-50 43h43m-45 8h46'],
  bomber: ['M12 4Q55 35 90 4l-5 12Q47 37 18 16Z','M50 24v56m-31-24 15-9m31 0 14 9M5 73h94m-95 5h95'],
  raincoat: ['m2 1 48 29L98 1 85 20 53 38 20 23Z','M57 34v50m7-37 19-1-2 17H65Z',[[49,45],[49,63]]],
  wrap: ['M7 2 67 33 93 2 88 17 70 39 34 80H24l34-48L14 18ZM0 61h100v7H0Z','m72 66 13 12m-13-12-5 13'],
  overalls: ['M17 12h10v22h46V12h10v29l-12 8H27L17 39Z','M33 47h35v17H33Zm-10 19-9 11m64-11 9 11',[[25,33],[75,33]]],
  knit: ['M17 4Q50 25 83 4l-7 13Q50 33 24 17Z','M24 10l2 8m10-3 2 8m11-6v7m12-7-1 6m12-10-1 7M12 36q18 10 36 0t38 0M10 50q18 10 36 0t38 0'],
  summerShirt: ['m23 6 23 14 29-15-8 21-19-4-16 6Z','M20 39v37m7-40v40m45-40v40m7-37v37M49 21v59m9-41h12v13H59Z'],
  doubleCoat: ['m13 3 37 29L83 4l-3 17-29 26-30-23Z','M56 41v39',[[39,48],[65,48],[39,63],[65,63]]]
};

const THEMES = ['christmas', 'birthday', 'tet', 'newyear', 'valentine', 'womensday', 'hungkings', 'national', 'childrensday', 'vulan', 'midautumn', 'halloween', 'teachersday', 'spring', 'summer', 'autumn', 'winter'];
const CUT_NAMES = Object.keys(CUTS);
const CHRISTMAS_CLOTH = { laptop: '#a54255', study: '#41674d', camera: '#729bb0', chef: '#b3784f' };

export function renderCapyGarment(theme, pose, placement, [main, accent, light], poseIndex) {
  const themeIndex = THEMES.indexOf(theme);
  const [body, protect, frame] = FIT[pose];
  if (themeIndex === -1) return '';
  const cut = CUT_NAMES[(themeIndex + 4 * poseIndex) % CUT_NAMES.length];
  const [collar, seams, buttons = []] = CUTS[cut];
  const cloth = theme === 'christmas' ? CHRISTMAS_CLOTH[pose] : [
    main, `color-mix(in srgb, ${main} 63%, ${accent})`,
    `color-mix(in srgb, ${main} 64%, ${light})`, accent
  ][poseIndex];
  const mask = `capy-outfit-${placement}-${pose}`;
  return `<g class="capy-garment" data-garment="${cut}" style="--cloth:${cloth};--cloth-trim:${light};--cloth-accent:${accent}">
    <defs>
      <mask id="${mask}"><path d="${body}" fill="white"/><path d="${protect}" fill="black"/></mask>
      <mask id="${mask}-silhouette" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200" style="mask-type:alpha">
        <image href="assets/capy-${pose}-nobg.png" width="200" height="200"/>
      </mask>
    </defs>
    <g mask="url(#${mask}-silhouette)">
      <g mask="url(#${mask})">
        <path class="cloth" d="${body}"/>
        <g transform="${frame}">
          <path class="collar" d="${collar}"/><path class="seam" d="${seams}"/>
          ${buttons.map(([x,y]) => `<circle class="button" cx="${x}" cy="${y}" r="3"/>`).join('')}
        </g>
        <path class="cloth-edge" d="${body}"/>
      </g>
    </g>
  </g>`;
}
