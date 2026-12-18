const THEMES = ['birthday','tet','christmas','newyear','valentine','womensday','hungkings','national','childrensday','vulan','midautumn','halloween','teachersday','spring','summer','autumn','winter'];

// Positions are normalized to the unchanged 200×200 Capybara PNGs.
const FIT = {
  laptop: { head: [144,34,53], ear: [152,48,43], eyes: [101,68,104,40], neck: [98,114,47] },
  study: { head: [142,33,52], ear: [155,44,43], eyes: [93,63,148,48], neck: [119,119,45] },
  camera: { head: [142,41,52], ear: [155,55,42], eyes: [97,77,126,44], neck: [140,128,42] },
  chef: { head: [143,34,46], ear: [143,50,42], eyes: [107,69,111,40], neck: [139,123,42] }
};

const HEADWEAR = {
  laptop: new Set(['birthday','christmas','national','childrensday','halloween','teachersday','summer','autumn','winter']),
  study: new Set(),
  camera: new Set(['tet','christmas','summer','autumn','winter']),
  chef: new Set()
};

// A few events use glasses, ribbons or ties in place of standard headwear.
const SPECIAL = {
  laptop: { valentine: [4,'neck'], summer: [0,'eyes'], teachersday: [8,'neck'] },
  study: { birthday: [5,'neck'], halloween: [2,'eyes'], teachersday: [3,'eyes'] },
  camera: { newyear: [1,'eyes'], spring: [7,'ear'], autumn: [9,'neck'] },
  chef: { christmas: [10,'neck'], national: [6,'neck'], summer: [11,'neck'] }
};

function sprite(atlas, index, [x, y, width, height = width], kind, anchor = '') {
  const fit = anchor === 'eyes' ? 'none' : 'xMidYMid meet';
  return `<image class="capy-ai-${kind}" data-icon="${atlas}-${index}" href="assets/capy-icons/${atlas}-${index}.png" x="${x-width/2}" y="${y-height/2}" width="${width}" height="${height}" preserveAspectRatio="${fit}"/>`;
}

export function renderSeasonalIcons(theme, src, placement) {
  const pose = src?.match(/capy-(laptop|study|camera|chef)-nobg\.png/)?.[1];
  const index = THEMES.indexOf(theme);
  if (!pose || index < 0) return '';
  const custom = SPECIAL[pose][theme];
  const anchor = custom?.[1] || (HEADWEAR[pose].has(theme) ? 'head' : 'ear');
  // Leave the chef's original toque visible. Only a small clip sits at its rim.
  const fit = FIT[pose][anchor];
  const accessory = sprite(custom ? 'special' : pose, custom?.[0] ?? index, fit, 'accessory', anchor);
  const symbolSize = placement === 'hero' ? 62 : placement === 'corner' ? 57 : 50;
  return accessory + sprite('symbol',index,[placement === 'hero' ? 186 : 193,109,symbolSize],'symbol');
}
