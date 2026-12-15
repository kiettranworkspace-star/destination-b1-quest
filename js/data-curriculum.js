// Destination B1 Quest — Complete 42 Units, 14 Reviews, 2 Progress Tests & Reference Appendix
// Re-exports all 58 detailed workbooks (724 auto-graded questions) & all 42 interactive lessons

export { WORKBOOK_EXERCISES, INTERACTIVE_LESSONS } from './workbooks/index.js';
export { BOOK_KEYS } from './bookkeys/index.js';

export const CURRICULUM = [
  // Pre-checkpoint (Units 1-9 + Reviews 1-3) — Month 1 / Foundation
  { id: 'u1', code: 'Unit 1', type: 'Grammar', title: 'Present simple, present continuous, stative verbs', page: 6, pages: 3, answerPage: 233, month: 1, week: 'Nền tảng' },
  { id: 'u2', code: 'Unit 2', type: 'Grammar', title: 'Past simple, past continuous, used to', page: 9, pages: 3, answerPage: 233, month: 1, week: 'Nền tảng' },
  { id: 'u3', code: 'Unit 3', type: 'Vocabulary', title: 'Fun and games', page: 12, pages: 4, answerPage: 233, month: 1, week: 'Nền tảng' },
  { id: 'r1', code: 'Review 1', type: 'Review', title: 'Review Units 1, 2 and 3', page: 16, pages: 2, answerPage: 234, month: 1, week: 'Nền tảng' },
  { id: 'u4', code: 'Unit 4', type: 'Grammar', title: 'Present perfect simple & continuous', page: 18, pages: 3, answerPage: 234, month: 1, week: 'Nền tảng' },
  { id: 'u5', code: 'Unit 5', type: 'Grammar', title: 'Past perfect simple & continuous', page: 21, pages: 3, answerPage: 234, month: 1, week: 'Nền tảng' },
  { id: 'u6', code: 'Unit 6', type: 'Vocabulary', title: 'Learning and doing', page: 24, pages: 4, answerPage: 235, month: 1, week: 'Nền tảng' },
  { id: 'r2', code: 'Review 2', type: 'Review', title: 'Review Units 4, 5 and 6', page: 28, pages: 2, answerPage: 235, month: 1, week: 'Nền tảng' },
  { id: 'u7', code: 'Unit 7', type: 'Grammar', title: 'Future time (present cont., will, be going to, present simple)', page: 30, pages: 3, answerPage: 235, month: 1, week: 'Nền tảng' },
  { id: 'u8', code: 'Unit 8', type: 'Grammar', title: 'Prepositions of time and place', page: 33, pages: 3, answerPage: 236, month: 1, week: 'Nền tảng' },
  { id: 'u9', code: 'Unit 9', type: 'Vocabulary', title: 'Coming and going', page: 36, pages: 4, answerPage: 236, month: 1, week: 'Nền tảng' },
  { id: 'r3', code: 'Review 3', type: 'Review', title: 'Review Units 7, 8 and 9', page: 40, pages: 2, answerPage: 236, month: 1, week: 'Nền tảng' },

  // Month 1 (Weeks 1-4)
  { id: 'u10', code: 'Unit 10', type: 'Grammar', title: 'The passive 1 (Present, Past, Future simple)', page: 42, pages: 3, answerPage: 237, month: 1, week: 'Tuần 1' },
  { id: 'u11', code: 'Unit 11', type: 'Grammar', title: 'The passive 2 (Continuous, Perfect, Modals)', page: 45, pages: 3, answerPage: 238, month: 1, week: 'Tuần 1' },
  { id: 'u12', code: 'Unit 12', type: 'Vocabulary', title: 'Friends and relations', page: 48, pages: 4, answerPage: 238, month: 1, week: 'Tuần 1' },
  { id: 'r4', code: 'Review 4', type: 'Review', title: 'Review Units 10, 11 and 12', page: 52, pages: 2, answerPage: 239, month: 1, week: 'Tuần 1' },

  { id: 'u13', code: 'Unit 13', type: 'Grammar', title: 'Countable and uncountable nouns', page: 54, pages: 3, answerPage: 239, month: 1, week: 'Tuần 2' },
  { id: 'u14', code: 'Unit 14', type: 'Grammar', title: 'Articles (a, an, the, zero article)', page: 57, pages: 3, answerPage: 239, month: 1, week: 'Tuần 2' },
  { id: 'u15', code: 'Unit 15', type: 'Vocabulary', title: 'Buying and selling', page: 60, pages: 4, answerPage: 240, month: 1, week: 'Tuần 2' },
  { id: 'r5', code: 'Review 5', type: 'Review', title: 'Review Units 13, 14 and 15', page: 64, pages: 2, answerPage: 240, month: 1, week: 'Tuần 2' },

  { id: 'u16', code: 'Unit 16', type: 'Grammar', title: 'Pronouns and possessive determiners', page: 66, pages: 3, answerPage: 241, month: 1, week: 'Tuần 3' },
  { id: 'u17', code: 'Unit 17', type: 'Grammar', title: 'Relative clauses', page: 69, pages: 3, answerPage: 241, month: 1, week: 'Tuần 3' },
  { id: 'u18', code: 'Unit 18', type: 'Vocabulary', title: 'Inventions and discoveries', page: 72, pages: 4, answerPage: 241, month: 1, week: 'Tuần 3' },
  { id: 'r6', code: 'Review 6', type: 'Review', title: 'Review Units 16, 17 and 18', page: 76, pages: 2, answerPage: 242, month: 1, week: 'Tuần 3' },

  { id: 'u19', code: 'Unit 19', type: 'Grammar', title: 'Modals 1: ability, permission, advice', page: 78, pages: 3, answerPage: 242, month: 1, week: 'Tuần 4' },
  { id: 'u20', code: 'Unit 20', type: 'Grammar', title: 'Modals 2: obligation, probability, possibility', page: 81, pages: 3, answerPage: 243, month: 1, week: 'Tuần 4' },
  { id: 'u21', code: 'Unit 21', type: 'Vocabulary', title: 'Sending and receiving', page: 84, pages: 4, answerPage: 243, month: 1, week: 'Tuần 4' },
  { id: 'r7', code: 'Review 7', type: 'Review', title: 'Review Units 19, 20 and 21', page: 88, pages: 2, answerPage: 243, month: 1, week: 'Tuần 4' },
  { id: 'pt1', code: 'Progress Test 1', type: 'Progress Test', title: 'Kiểm tra tổng hợp Units 1–21 (Mục tiêu ≥ 80%)', page: 90, pages: 4, answerPage: 244, month: 1, week: 'Tuần 4' },

  // Month 2 (Weeks 5-8)
  { id: 'u22', code: 'Unit 22', type: 'Grammar', title: 'Modals 3: the modal perfect', page: 94, pages: 3, answerPage: 244, month: 2, week: 'Tuần 5' },
  { id: 'u23', code: 'Unit 23', type: 'Grammar', title: 'Questions, question tags, indirect questions', page: 97, pages: 3, answerPage: 245, month: 2, week: 'Tuần 5' },
  { id: 'u24', code: 'Unit 24', type: 'Vocabulary', title: 'People and daily life', page: 100, pages: 4, answerPage: 245, month: 2, week: 'Tuần 5' },
  { id: 'r8', code: 'Review 8', type: 'Review', title: 'Review Units 22, 23 and 24', page: 104, pages: 2, answerPage: 245, month: 2, week: 'Tuần 5' },

  { id: 'u25', code: 'Unit 25', type: 'Grammar', title: 'So and such, too and enough', page: 106, pages: 3, answerPage: 246, month: 2, week: 'Tuần 6' },
  { id: 'u26', code: 'Unit 26', type: 'Grammar', title: 'Comparatives and superlatives', page: 109, pages: 3, answerPage: 246, month: 2, week: 'Tuần 6' },
  { id: 'u27', code: 'Unit 27', type: 'Vocabulary', title: 'Working and earning', page: 112, pages: 4, answerPage: 247, month: 2, week: 'Tuần 6' },
  { id: 'r9', code: 'Review 9', type: 'Review', title: 'Review Units 25, 26 and 27', page: 116, pages: 2, answerPage: 247, month: 2, week: 'Tuần 6' },

  { id: 'u28', code: 'Unit 28', type: 'Grammar', title: 'Conditionals 1: zero, first, second', page: 118, pages: 3, answerPage: 247, month: 2, week: 'Tuần 7' },
  { id: 'u29', code: 'Unit 29', type: 'Grammar', title: 'Conditionals 2: third', page: 121, pages: 3, answerPage: 248, month: 2, week: 'Tuần 7' },
  { id: 'u30', code: 'Unit 30', type: 'Vocabulary', title: 'Body and lifestyle', page: 124, pages: 4, answerPage: 248, month: 2, week: 'Tuần 7' },
  { id: 'r10', code: 'Review 10', type: 'Review', title: 'Review Units 28, 29 and 30', page: 128, pages: 2, answerPage: 248, month: 2, week: 'Tuần 7' },

  { id: 'u31', code: 'Unit 31', type: 'Grammar', title: 'Reported speech', page: 130, pages: 3, answerPage: 249, month: 2, week: 'Tuần 8' },
  { id: 'u32', code: 'Unit 32', type: 'Grammar', title: 'Reported questions, orders, requests', page: 133, pages: 3, answerPage: 249, month: 2, week: 'Tuần 8' },
  { id: 'u33', code: 'Unit 33', type: 'Vocabulary', title: 'Creating and building', page: 136, pages: 4, answerPage: 250, month: 2, week: 'Tuần 8' },
  { id: 'r11', code: 'Review 11', type: 'Review', title: 'Review Units 31, 32 and 33', page: 140, pages: 2, answerPage: 250, month: 2, week: 'Tuần 8' },

  // Month 3 (Weeks 9-12)
  { id: 'u34', code: 'Unit 34', type: 'Grammar', title: 'Direct and indirect objects', page: 142, pages: 3, answerPage: 250, month: 3, week: 'Tuần 9' },
  { id: 'u35', code: 'Unit 35', type: 'Grammar', title: 'Wish', page: 145, pages: 3, answerPage: 251, month: 3, week: 'Tuần 9' },
  { id: 'u36', code: 'Unit 36', type: 'Vocabulary', title: 'Nature and the universe', page: 148, pages: 4, answerPage: 251, month: 3, week: 'Tuần 9' },
  { id: 'r12', code: 'Review 12', type: 'Review', title: 'Review Units 34, 35 and 36', page: 152, pages: 2, answerPage: 251, month: 3, week: 'Tuần 9' },

  { id: 'u37', code: 'Unit 37', type: 'Grammar', title: '-ing and infinitive', page: 154, pages: 3, answerPage: 252, month: 3, week: 'Tuần 10' },
  { id: 'u38', code: 'Unit 38', type: 'Grammar', title: 'Both, either, neither, so, nor', page: 157, pages: 3, answerPage: 252, month: 3, week: 'Tuần 10' },
  { id: 'u39', code: 'Unit 39', type: 'Vocabulary', title: 'Laughing and crying', page: 160, pages: 4, answerPage: 253, month: 3, week: 'Tuần 10' },
  { id: 'r13', code: 'Review 13', type: 'Review', title: 'Review Units 37, 38 and 39', page: 164, pages: 2, answerPage: 253, month: 3, week: 'Tuần 10' },

  { id: 'u40', code: 'Unit 40', type: 'Grammar', title: 'Connectives', page: 166, pages: 3, answerPage: 253, month: 3, week: 'Tuần 11' },
  { id: 'u41', code: 'Unit 41', type: 'Grammar', title: 'The causative (have/get sth done)', page: 169, pages: 3, answerPage: 254, month: 3, week: 'Tuần 11' },
  { id: 'u42', code: 'Unit 42', type: 'Vocabulary', title: 'Problems and solutions', page: 172, pages: 4, answerPage: 254, month: 3, week: 'Tuần 11' },
  { id: 'r14', code: 'Review 14', type: 'Review', title: 'Review Units 40, 41 and 42', page: 176, pages: 2, answerPage: 255, month: 3, week: 'Tuần 11' },
  { id: 'pt2', code: 'Progress Test 2', type: 'Progress Test', title: 'Tổng duyệt Units 22–42 & khóa sổ Destination B1', page: 178, pages: 4, answerPage: 255, month: 3, week: 'Tuần 12' }
];

export const REFERENCE_APPENDIX = [
  { id: 'ref:182', code: 'Phụ lục Tr. 182', title: 'Irregular present forms & Irregular verbs (Động từ bất quy tắc)', page: 182, pages: 2 },
  { id: 'ref:184', code: 'Phụ lục Tr. 184', title: 'Topic Vocabulary Database (Bảng từ vựng theo chủ đề)', page: 184, pages: 18 },
  { id: 'ref:202', code: 'Phụ lục Tr. 202', title: 'Phrasal Verbs Database (Bảng cụm động từ)', page: 202, pages: 4 },
  { id: 'ref:206', code: 'Phụ lục Tr. 206', title: 'Prepositional Phrases Database (Cụm giới từ)', page: 206, pages: 2 },
  { id: 'ref:208', code: 'Phụ lục Tr. 208', title: 'Word Patterns Database (Cấu trúc đi kèm từ)', page: 208, pages: 4 },
  { id: 'ref:212', code: 'Phụ lục Tr. 212', title: 'Word Formation Database (Cấu tạo từ)', page: 212, pages: 6 },
  { id: 'ref:232', code: 'Đáp án Tr. 232', title: 'Answer Key — Đáp án trọn bộ cuối sách (Tr. 232–256)', page: 232, pages: 25 }
];
