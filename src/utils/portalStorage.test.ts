import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_SUBJECT_MODULES } from '../data/index.ts';
import {
  addWrongQuestionIds,
  buildSearchTargetsFromModules,
  calculateMasteryStats,
  calculateStudentGrade,
  formatExamCountdown,
  getMatchingSubjectIds,
  parsePortalBackupJson,
  removeWrongQuestionId,
  searchPortalTargets,
  toggleMasteryItem,
} from './portalStorage.ts';

test('toggleMasteryItem and calculateMasteryStats compute accurate percentages', () => {
  let map = toggleMasteryItem({}, 'informatyka-ekonomiczna', 'ie-card-jezeli');
  map = toggleMasteryItem(map, 'informatyka-ekonomiczna', 'ie-ex-1');

  const stats = calculateMasteryStats(map['informatyka-ekonomiczna'], [
    'ie-card-jezeli',
    'ie-card-oraz-lub',
    'ie-ex-1',
    'ie-ex-2',
  ]);
  assert.equal(stats.mastered, 2);
  assert.equal(stats.total, 4);
  assert.equal(stats.percent, 50);

  map = toggleMasteryItem(map, 'informatyka-ekonomiczna', 'ie-card-jezeli');
  const afterRemove = calculateMasteryStats(map['informatyka-ekonomiczna'], [
    'ie-card-jezeli',
    'ie-card-oraz-lub',
    'ie-ex-1',
    'ie-ex-2',
  ]);
  assert.equal(afterRemove.percent, 25);
});

test('formatExamCountdown formats Polish days, hours, and past dates', () => {
  const now = new Date('2026-12-07T10:00:00.000Z').getTime();

  const oneDayFiveHours = formatExamCountdown('2026-12-08T15:00:00.000Z', now);
  assert.equal(oneDayFiveHours.label, 'Za 1 dzień, 5 godz.');
  assert.equal(oneDayFiveHours.isUrgent, true);

  const fourDaysTwoHours = formatExamCountdown('2026-12-11T12:00:00.000Z', now);
  assert.equal(fourDaysTwoHours.label, 'Za 4 dni, 2 godz.');
  assert.equal(fourDaysTwoHours.isUrgent, false);

  const sameDay = formatExamCountdown('2026-12-07T14:00:00.000Z', now);
  assert.equal(sameDay.label, 'Dziś · za 4 godz.');

  const past = formatExamCountdown('2026-12-06T10:00:00.000Z', now);
  assert.equal(past.label, 'Termin minął');
  assert.equal(past.isPast, true);
});

test('searchPortalTargets matches Polish Excel functions and diacritic-insensitive queries across subjects', () => {
  const targets = buildSearchTargetsFromModules(ALL_SUBJECT_MODULES, [
    { id: 'macierze', title: 'Macierze', subtitle: 'Wyznaczniki i układ Cramera' },
  ]);

  const excelMatches = searchPortalTargets(targets, 'wyszukaj.pionowo');
  assert.ok(excelMatches.length > 0);
  assert.equal(excelMatches[0].subjectId, 'informatyka-ekonomiczna');

  const financeMatches = searchPortalTargets(targets, 'w.przyszla');
  assert.ok(financeMatches.length > 0);
  assert.equal(financeMatches[0].subjectId, 'matematyka-finansowa');

  const itMatches = searchPortalTargets(targets, 'phishing');
  assert.ok(itMatches.length > 0);
  assert.equal(itMatches[0].subjectId, 'technologie-informacyjne');

  const dateDaySubjects = getMatchingSubjectIds(targets, 'dzien.tyg');
  assert.ok(dateDaySubjects.has('informatyka-ekonomiczna'));
  assert.ok(dateDaySubjects.has('technologie-informacyjne'));

  const hlookupMatches = searchPortalTargets(targets, 'wyszukaj.poziomo');
  assert.ok(hlookupMatches.length > 0);
  assert.equal(hlookupMatches[0].subjectId, 'informatyka-ekonomiczna');

  const matchedSubjects = getMatchingSubjectIds(targets, 'wyznaczniki');
  assert.ok(matchedSubjects.has('matematyka-1'));
});

test('all taught formulas, exercises, and correct answers use Polish Excel function names only', () => {
  const forbiddenEnglishExcel =
    /\b(IF|VLOOKUP|HLOOKUP|SUMIF|COUNTIF|SUMIFS|COUNTIFS|IFERROR|TODAY|NOW|WEEKDAY|PMT|FV|PV|ROUND|SQRT)\(/i;
  for (const mod of ALL_SUBJECT_MODULES) {
    const taughtSerialized = JSON.stringify({
      cheatSheetSections: mod.cheatSheetSections,
      practiceExercises: mod.practiceExercises,
      correctQuizAnswers: mod.quizQuestions.map((q) => q.options[q.correctIndex]),
    });
    assert.equal(
      forbiddenEnglishExcel.test(taughtSerialized),
      false,
      `Znaleziono angielską funkcję Excela w nauczanych materiałach modułu ${mod.subjectId}`,
    );
  }

  const ieModule = ALL_SUBJECT_MODULES.find(
    (m) => m.subjectId === 'informatyka-ekonomiczna',
  );
  assert.ok(ieModule, 'Brak modułu Informatyka Ekonomiczna');
  assert.equal(ieModule.cheatSheetSections.length, 8);
  assert.equal(ieModule.quizQuestions.length, 24);
  assert.equal(ieModule.practiceExercises.length, 12);
  for (const section of ieModule.cheatSheetSections) {
    assert.ok(
      section.chapterNumber && section.chapterNumber >= 1 && section.chapterNumber <= 8,
      `Dział ${section.id} powinien mieć numer 1–8`,
    );
    assert.ok(
      ieModule.practiceExercises.some((ex) => ex.chapterId === section.id),
      `Dział ${section.id} powinien mieć przypisane co najmniej 1 zadanie praktyczne`,
    );
    for (const card of section.cards) {
      assert.ok(
        card.miniGrid && card.miniGrid.rows.length > 0,
        `Karta ${card.id} powinna mieć mini-siatkę komórek`,
      );
    }
  }
});

test('parsePortalBackupJson validates valid backups and safely rejects invalid JSON', () => {
  const validJson = JSON.stringify({
    version: 1,
    exportedAt: '2026-12-07T16:00:00.000Z',
    masteryMap: { 'informatyka-ekonomiczna': ['ie-card-jezeli', 'ie-ex-11'] },
    exams: [
      {
        id: 'exam-1',
        subjectName: 'Informatyka Ekonomiczna',
        examDateIso: '2026-12-20T09:00:00.000Z',
      },
    ],
    notes: {
      'informatyka-ekonomiczna': 'Pamiętać o średnikach i dolarach!',
      'matematyka-finansowa': '',
      'technologie-informacyjne': '',
    },
    wrongQuestionIds: ['ie-q3', 'ie-q11'],
    sandboxSolvedIds: ['sb-1', 'sb-2'],
  });

  const okResult = parsePortalBackupJson(validJson);
  assert.equal(okResult.ok, true);
  if (okResult.ok) {
    assert.deepEqual(okResult.data.masteryMap['informatyka-ekonomiczna'], [
      'ie-card-jezeli',
      'ie-ex-11',
    ]);
    assert.equal(okResult.data.exams.length, 1);
    assert.equal(
      okResult.data.notes['informatyka-ekonomiczna'],
      'Pamiętać o średnikach i dolarach!',
    );
    assert.deepEqual(okResult.data.wrongQuestionIds, ['ie-q3', 'ie-q11']);
    assert.deepEqual(okResult.data.sandboxSolvedIds, ['sb-1', 'sb-2']);
  }

  const badSyntax = parsePortalBackupJson('{broken json');
  assert.equal(badSyntax.ok, false);

  const unrelatedObj = parsePortalBackupJson('{"foo": "bar"}');
  assert.equal(unrelatedObj.ok, false);
});

test('calculateStudentGrade maps exam percentages to Polish university grades 2.0-5.0', () => {
  assert.deepEqual(calculateStudentGrade(0), {
    grade: '2.0',
    label: 'Niezaliczone',
    passed: false,
  });
  assert.deepEqual(calculateStudentGrade(49), {
    grade: '2.0',
    label: 'Niezaliczone',
    passed: false,
  });
  assert.deepEqual(calculateStudentGrade(50), {
    grade: '3.0',
    label: 'Dostateczny',
    passed: true,
  });
  assert.deepEqual(calculateStudentGrade(60), {
    grade: '3.5',
    label: 'Dostateczny plus',
    passed: true,
  });
  assert.deepEqual(calculateStudentGrade(73), {
    grade: '4.0',
    label: 'Dobry',
    passed: true,
  });
  assert.deepEqual(calculateStudentGrade(85), {
    grade: '4.5',
    label: 'Dobry plus',
    passed: true,
  });
  assert.deepEqual(calculateStudentGrade(93), {
    grade: '5.0',
    label: 'Bardzo dobry',
    passed: true,
  });
});

test('addWrongQuestionIds deduplicates and removeWrongQuestionId deletes solved error', () => {
  const added = addWrongQuestionIds(['q-1'], ['q-1', 'q-2', 'q-3']);
  assert.deepEqual(added, ['q-1', 'q-2', 'q-3']);

  const afterSolved = removeWrongQuestionId(added, 'q-2');
  assert.deepEqual(afterSolved, ['q-1', 'q-3']);
});
