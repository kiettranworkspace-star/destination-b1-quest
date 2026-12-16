// Destination B1 Quest — 111-Day Duolingo Learning Path Generator
// Rule 1: 2 pages/day; if 1 page remains in a unit, merge into 3 pages (Grammar 3p -> 1 day of 3p; Vocab 4p -> 2+2; Review 2p -> 2; PT 4p -> 2+2)
// Rule 2: 2 Curriculum Days + 1 Communication Day (alternating Daily & Basic Office English)

import { CURRICULUM } from './data-curriculum.js';
import { COMM_LESSONS } from './data-comm.js';

function buildCurriculumDays() {
  const days = [];
  for (const item of CURRICULUM) {
    const start = item.page;
    const total = item.pages;
    // Split pages: 2 pages/day; if remaining === 1, merge into 3 pages
    const chunks = [];
    let cursor = start;
    let remaining = total;
    while (remaining > 0) {
      if (remaining === 3) {
        chunks.push([cursor, cursor + 1, cursor + 2]);
        cursor += 3;
        remaining = 0;
      } else if (remaining >= 2) {
        chunks.push([cursor, cursor + 1]);
        cursor += 2;
        remaining -= 2;
      } else {
        chunks.push([cursor]);
        cursor += 1;
        remaining = 0;
      }
    }

    chunks.forEach((pagesArr, idx) => {
      const partLabel = chunks.length > 1 ? ` (Phần ${idx + 1}/${chunks.length})` : '';
      days.push({
        kind: 'curriculum',
        unitId: item.id,
        code: item.code,
        unitType: item.type,
        title: `${item.code}${partLabel}`,
        subtitle: item.title,
        pages: pagesArr,
        pageRangeLabel: `Tr. ${pagesArr[0]}–${pagesArr[pagesArr.length - 1]} (${pagesArr.length} trang)`,
        answerPage: item.answerPage,
        month: item.month
      });
    });
  }
  return days;
}

function buildDailyPlan() {
  const currDays = buildCurriculumDays(); // 74 days
  const plan = [];
  let currIdx = 0;
  let commIdx = 0;
  let dayNum = 1;
  let reviewCount = 0;
  let sinceLastReview = [];

  const pushReviewDay = () => {
    if (!sinceLastReview.length) return;
    reviewCount += 1;
    const topics = [...sinceLastReview];
    sinceLastReview = [];
    const previewTitles = topics.map(t => t.title).join(' · ');
    plan.push({
      day: dayNum++,
      id: `day-${dayNum - 1}`,
      chapter: Math.ceil((dayNum - 1) / 10),
      kind: 'comm-review',
      reviewIndex: reviewCount,
      reviewCommIds: topics.map(t => t.id),
      icon: '🔁',
      code: 'Ôn tập Giao tiếp',
      title: `Ôn tập Giao tiếp #${reviewCount}`,
      subtitle: `Tổng ôn ${topics.length} chủ đề: ${previewTitles}`,
      pages: [],
      pageRangeLabel: `🔁 Ôn định kỳ (${topics.length} chủ đề)`
    });
  };

  while (currIdx < currDays.length) {
    // 2 Curriculum Days
    for (let k = 0; k < 2 && currIdx < currDays.length; k++) {
      const c = currDays[currIdx++];
      plan.push({
        day: dayNum++,
        id: `day-${dayNum - 1}`,
        chapter: Math.ceil((dayNum - 1) / 10),
        ...c
      });
    }
    // + 1 Communication Day
    if (commIdx < COMM_LESSONS.length) {
      const comm = COMM_LESSONS[commIdx++];
      plan.push({
        day: dayNum++,
        id: `day-${dayNum - 1}`,
        chapter: Math.ceil((dayNum - 1) / 10),
        kind: 'comm',
        commId: comm.id,
        category: comm.category,
        icon: comm.icon,
        code: comm.category === 'office' ? 'Giao tiếp Văn phòng' : 'Giao tiếp Hằng ngày',
        title: comm.title,
        subtitle: comm.subtitle,
        pages: [],
        pageRangeLabel: comm.category === 'office' ? '💼 Văn phòng cơ bản' : '🏠 Đời sống hằng ngày'
      });
      sinceLastReview.push(comm);

      // Spaced Communication Review every 4 communication lessons (~every 12-13 days)
      if (sinceLastReview.length >= 4) {
        pushReviewDay();
      }
    }
  }
  // Final wrap-up review for any remaining communication lessons
  if (sinceLastReview.length > 0) {
    pushReviewDay();
  }
  return plan;
}

export const DAILY_PLAN = buildDailyPlan();

export function getDayById(dayId) {
  return DAILY_PLAN.find(d => d.id === dayId) || DAILY_PLAN[0];
}
