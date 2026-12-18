const THEMES = ['birthday','tet','christmas','newyear','valentine','womensday','hungkings','national','childrensday','vulan','midautumn','halloween','teachersday','spring','summer','autumn','winter'];

// Positions are normalized to the unchanged 200×200 Capybara PNGs.
const FIT = {
  laptop: { head: [144,34,53], ear: [152,48,43], eyes: [[77.6,68],[124.7,68.2]], neck: [98,114,47] },
  study: { head: [142,33,52], ear: [155,44,43], eyes: [[83.4,63.8],[129.7,62.6]], neck: [119,119,45] },
  camera: { head: [142,41,52], ear: [155,55,42], eyes: [[74.8,78.8],[127.5,77.8]], neck: [140,128,42] },
  chef: { head: [143,34,46], ear: [143,50,42], eyes: [[80.7,69.1],[129,71.5]], neck: [139,123,42] }
};

const HEADWEAR = {
  laptop: new Set(['birthday','christmas','national','childrensday','halloween','teachersday','summer','autumn','winter']),
  study: new Set(),
  camera: new Set(['tet','christmas','summer','autumn','winter']),
  chef: new Set()
};

// Lens centers measured from the two transparent openings in each PNG.
const LENSES = [
  [160,74,43.2,37.5,116],
  [170,66,45.2,33.8,122.6],
  [156,82,39.6,44.6,116.1],
  [166,50,42.9,24.7,122.9]
];

// Keep original objects in front of the scarf: glass, pencil, camera and piping bag.
const SCARVES = {
  laptop: [0, [104,125,127,43], 'M106 100 Q118 94 130 98 Q149 97 151 114 Q152 128 139 134 L137 141 Q148 144 147 153 Q143 163 118 161 Q105 157 109 147 L116 139 Q121 135 117 130 Q105 126 106 100Z M0 125 L88 128 L94 184 H0Z'],
  study: [1, [105,120,130,42], 'M40 99 L48 99 Q57 111 58 123 Q65 133 62 145 L70 161 59 169 47 147 Q39 136 44 123Z M0 150 Q36 158 60 148 Q79 153 112 155 Q129 144 148 148 L163 165 L200 170 V200 H0Z'],
  camera: [2, [104,128,130,42], 'M0 111 Q31 104 67 109 Q82 102 99 108 L107 115 L106 143 Q118 142 128 149 Q140 161 132 174 Q123 180 104 170 L17 174 L0 151Z'],
  chef: [3, [101,124,125,41], 'M45 118 Q42 107 55 101 L64 87 Q73 79 81 88 L83 101 L99 111 Q107 114 110 114 L117 113 Q123 120 118 134 L111 146 Q101 153 91 150 L77 138 64 129 56 140 L43 135Z M0 173 H40 Q50 168 55 164 Q62 147 83 146 Q105 145 124 154 L152 175 H200 V200 H0Z']
};

const SPECIAL = {
  laptop: { valentine: [4,'neck'], summer: [0,'eyes'], teachersday: [8,'neck'] },
  study: { birthday: [5,'neck'], halloween: [2,'eyes'], teachersday: [3,'eyes'] },
  camera: { newyear: [1,'eyes'], spring: [7,'ear'], autumn: [9,'neck'] },
  chef: { christmas: [3,'scarf'], national: [6,'neck'], summer: [11,'neck'] }
};

function sprite(atlas, index, [x, y, width, height = width], kind, fit = 'xMidYMid meet') {
  return `<image class="capy-ai-${kind}" data-icon="${atlas}-${index}" href="assets/capy-icons/${atlas}-${index}.png" x="${x-width/2}" y="${y-height/2}" width="${width}" height="${height}" preserveAspectRatio="${fit}"/>`;
}

function renderGlasses(index, [[leftX,leftY],[rightX,rightY]]) {
  const [width,height,leftLensX,lensY,rightLensX] = LENSES[index];
  const dx = rightX - leftX;
  const dy = rightY - leftY;
  const scale = Math.hypot(dx, dy) / (rightLensX - leftLensX);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  return `<g transform="translate(${leftX} ${leftY}) rotate(${angle}) scale(${scale} ${scale*.76}) translate(${-leftLensX} ${-lensY})">${sprite('special',index,[width/2,height/2,width,height],'accessory','none')}</g>`;
}

function renderScarf(pose, placement) {
  const [index,fit,foreground] = SCARVES[pose];
  const mask = `capy-scarf-${placement}-${pose}`;
  return `<defs><mask id="${mask}" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
    <rect width="200" height="200" fill="white"/><path d="${foreground}" fill="black"/>
    </mask></defs><g mask="url(#${mask})">${sprite('scarf',index,fit,'accessory','none')}</g>`;
}

export function renderSeasonalIcons(theme, src, placement) {
  const pose = src?.match(/capy-(laptop|study|camera|chef)-nobg\.png/)?.[1];
  const index = THEMES.indexOf(theme);
  if (!pose || index < 0) return '';
  const custom = SPECIAL[pose][theme];
  const anchor = theme === 'winter' ? 'scarf' : custom?.[1] || (HEADWEAR[pose].has(theme) ? 'head' : 'ear');
  const accessory = anchor === 'scarf' ? renderScarf(pose, placement)
    : anchor === 'eyes' ? renderGlasses(custom[0], FIT[pose].eyes)
    : sprite(custom ? 'special' : pose, custom?.[0] ?? index, FIT[pose][anchor], 'accessory');
  const symbolSize = placement === 'hero' ? 57 : placement === 'corner' ? 49 : 37;
  const symbolY = anchor === 'scarf' ? 69 : anchor === 'eyes' || anchor === 'ear' || theme === 'birthday' ? 130 : 115;
  return accessory + sprite('symbol',index,[placement === 'hero' ? 194 : 188,symbolY,symbolSize],'symbol');
}
