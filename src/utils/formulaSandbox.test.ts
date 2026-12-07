import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SANDBOX_CHALLENGES,
  validateSandboxFormula,
} from './formulaSandbox.ts';

test('all 10 sandbox challenges pass with their exampleSolution', () => {
  assert.equal(SANDBOX_CHALLENGES.length, 10);
  for (const challenge of SANDBOX_CHALLENGES) {
    const result = validateSandboxFormula(challenge.exampleSolution, challenge);
    assert.equal(
      result.isValid,
      true,
      `Wyzwanie ${challenge.id} powinno zaliczyć wzór ${challenge.exampleSolution}, ale zwróciło: ${result.message}`,
    );
    assert.equal(result.resultDisplay, challenge.resultDisplay);
  }
});

test('validator explains missing equals sign in plain Polish', () => {
  const challenge = SANDBOX_CHALLENGES[0];
  const result = validateSandboxFormula('JEŻELI(D2>=15000; "Premia"; "Brak")', challenge);
  assert.equal(result.isValid, false);
  assert.equal(result.errorType, 'missing-equals');
  assert.match(result.message, /znaku równości \(=\)/i);
});

test('validator catches English Excel function names and suggests Polish equivalents', () => {
  const ifResult = validateSandboxFormula(
    '=IF(D2>=15000; "Premia"; "Brak")',
    SANDBOX_CHALLENGES[0],
  );
  assert.equal(ifResult.isValid, false);
  assert.equal(ifResult.errorType, 'english-function');
  assert.match(ifResult.message, /JEŻELI zamiast IF/);

  const vlookupResult = validateSandboxFormula(
    '=VLOOKUP(B2; $H$7:$I$8; 2; FAŁSZ)',
    SANDBOX_CHALLENGES[7],
  );
  assert.equal(vlookupResult.isValid, false);
  assert.equal(vlookupResult.errorType, 'english-function');
  assert.match(vlookupResult.message, /WYSZUKAJ\.PIONOWO zamiast VLOOKUP/);

  const countifResult = validateSandboxFormula(
    '=COUNTIF(B2:B6; "Kanada")',
    SANDBOX_CHALLENGES[4],
  );
  assert.equal(countifResult.isValid, false);
  assert.equal(countifResult.errorType, 'english-function');
  assert.match(countifResult.message, /LICZ\.JEŻELI zamiast COUNTIF/);
});

test('validator catches comma argument separator while permitting Polish decimal commas', () => {
  const commaSep = validateSandboxFormula(
    '=JEŻELI(D2>=15000, "Premia", "Brak")',
    SANDBOX_CHALLENGES[0],
  );
  assert.equal(commaSep.isValid, false);
  assert.equal(commaSep.errorType, 'comma-separator');
  assert.match(commaSep.message, /średnikiem \(;\)/);
});

test('validator catches missing quotes around text and missing dollar sign locks', () => {
  const noQuotes = validateSandboxFormula(
    '=LICZ.JEŻELI(B2:B6; Kanada)',
    SANDBOX_CHALLENGES[4],
  );
  assert.equal(noQuotes.isValid, false);
  assert.equal(noQuotes.errorType, 'missing-quotes');
  assert.match(noQuotes.message, /cudzysłow/i);

  const noDollarCell = validateSandboxFormula('=D2*I5', SANDBOX_CHALLENGES[1]);
  assert.equal(noDollarCell.isValid, false);
  assert.equal(noDollarCell.errorType, 'missing-dollar');
  assert.match(noDollarCell.message, /\$/);

  const noDollarRange = validateSandboxFormula(
    '=WYSZUKAJ.PIONOWO(B2; H7:I8; 2; FAŁSZ)',
    SANDBOX_CHALLENGES[7],
  );
  assert.equal(noDollarRange.isValid, false);
  assert.equal(noDollarRange.errorType, 'missing-dollar');
});
