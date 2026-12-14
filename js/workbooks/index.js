// Destination B1 Quest — Unified 42 Units + 14 Reviews + 2 Progress Tests Workbooks & Lessons

import { WB_PART_1, LESSONS_PART_1 } from './wb-part1.js';
import { WB_PART_2, LESSONS_PART_2 } from './wb-part2.js';
import { WB_PART_3, LESSONS_PART_3 } from './wb-part3.js';
import { WB_PART_4, LESSONS_PART_4 } from './wb-part4.js';

export const WORKBOOK_EXERCISES = {
  ...WB_PART_1,
  ...WB_PART_2,
  ...WB_PART_3,
  ...WB_PART_4
};

export const INTERACTIVE_LESSONS = {
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
  ...LESSONS_PART_4
};
