import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EXCEL_LAB_SCENARIOS,
  diagnoseFormulaSyntax,
  evaluateExcelSheet,
  extractFormulaReferences,
} from './excelGridEngine.ts';

test('all 4 built-in Excel lab scenarios evaluate cleanly without formula errors', () => {
  assert.equal(EXCEL_LAB_SCENARIOS.length, 4);
  for (const scenario of EXCEL_LAB_SCENARIOS) {
    const evaluated = evaluateExcelSheet(scenario.cells, scenario.percentCells);
    for (const [key, cell] of Object.entries(evaluated)) {
      assert.notEqual(
        cell.result.kind,
        'error',
        `Scenariusz ${scenario.id} ma błąd w komórce ${key}: ${cell.display}`,
      );
    }
  }
});

test('real-time engine evaluates Polish Excel functions and arithmetic accurately', () => {
  const sheet = evaluateExcelSheet({
    A1: 'Kanada',
    A2: 'Australia',
    A3: 'Kanada',
    B1: '1000',
    B2: '2500',
    B3: '1500',
    C1: '=SUMA(B1:B3)',
    C2: '=ŚREDNIA(B1:B3)',
    C3: '=MIN(B1:B3)',
    C4: '=MAX(B1:B3)',
    C5: '=JEŻELI(ORAZ(B1>=1000; A1="Kanada"); "OK"; "NIE")',
    C6: '=LICZ.JEŻELI(A1:A3; "Kanada")',
    C7: '=SUMA.JEŻELI(A1:A3; "Kanada"; B1:B3)',
    C8: '=ZAOKR(12,345; 1)',
    C9: '=DUŻY(B1:B3; 2)',
    C10: '=ILE.NIEPUSTYCH(A1:A3)',
    D1: '2026-12-07', // poniedziałek
    D2: '=ROK(D1)',
    D3: '=DZIEŃ.TYG(D1; 2)',
    E1: '=B1/0',
    G1: '0',
    H1: '5%',
    G2: '1500',
    H2: '10%',
    G3: '3000',
    H3: '15%',
    F1: '=WYSZUKAJ.PIONOWO(2000; $G$1:$H$3; 2; PRAWDA)',
    F2: '=WYSZUKAJ.PIONOWO("Australia"; A1:B3; 2; FAŁSZ)',
    F3: '=LUB(B1>5000; B2>2000)',
  });

  assert.equal(sheet.C1.display, '5000');
  assert.equal(sheet.C2.display, '1666,67');
  assert.equal(sheet.C3.display, '1000');
  assert.equal(sheet.C4.display, '2500');
  assert.equal(sheet.C5.display, 'OK');
  assert.equal(sheet.C6.display, '2');
  assert.equal(sheet.C7.display, '2500');
  assert.equal(sheet.C8.display, '12,3');
  assert.equal(sheet.C9.display, '1500');
  assert.equal(sheet.C10.display, '3');
  assert.equal(sheet.D2.display, '2026');
  assert.equal(sheet.D3.display, '1');
  assert.equal(sheet.E1.display, '#DZIEL/0!');
  assert.equal(sheet.F1.display, '10%');
  assert.equal(sheet.F2.display, '2500');
  assert.equal(sheet.F3.display, 'PRAWDA');
});

test('extractFormulaReferences highlights cells and ranges while ignoring quoted text', () => {
  const refs = extractFormulaReferences(
    '=WYSZUKAJ.PIONOWO(D2; $G$2:$H$5; 2; PRAWDA) & "A1"',
  );
  assert.equal(refs.length, 2);
  assert.equal(refs[0].rawRef, 'D2');
  assert.equal(refs[0].startCol, 3);
  assert.equal(refs[0].startRow, 2);
  assert.equal(refs[1].rawRef, '$G$2:$H$5');
  assert.equal(refs[1].startCol, 6);
  assert.equal(refs[1].endCol, 7);
  assert.equal(refs[1].startRow, 2);
  assert.equal(refs[1].endRow, 5);
});

test('diagnoseFormulaSyntax gives clear Polish hints for common mistakes', () => {
  const missingEq = diagnoseFormulaSyntax('SUMA(E2:E6)');
  assert.ok(missingEq);
  assert.equal(missingEq.suggestion, '=SUMA(E2:E6)');

  const eng = diagnoseFormulaSyntax('=VLOOKUP(C2; $G$2:$H$5; 2; PRAWDA)');
  assert.ok(eng);
  assert.match(eng.detail, /WYSZUKAJ\.PIONOWO/);

  const comma = diagnoseFormulaSyntax('=JEŻELI(E2>=15000, "Tak", "Nie")');
  assert.ok(comma);
  assert.match(comma.detail, /średnikiem/);

  // Polish decimal comma must NOT trigger a separator error
  const validDecimal = diagnoseFormulaSyntax('=ZAOKR((DZIŚ()-C2)/365,25; 1)');
  assert.equal(validDecimal, null);
});
