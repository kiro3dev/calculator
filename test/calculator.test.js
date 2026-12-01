const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  add,
  subtract,
  multiply,
  divide,
  power,
  sqrt,
  percentage,
  createHistory,
} = require('../src/calculator');

describe('Calculator operations and history', () => {
  it('performs basic arithmetic correctly', () => {
    assert.equal(add(10, 5), 15);
    assert.equal(subtract(20, 8), 12);
    assert.equal(multiply(6, 7), 42);
    assert.equal(divide(20, 4), 5);
  });

  it('performs power, sqrt, and percentage correctly', () => {
    assert.equal(power(2, 5), 32);
    assert.equal(sqrt(81), 9);
    assert.equal(percentage(25, 200), 12.5);
  });

  it('handles invalid operations and inputs with errors', () => {
    assert.throws(() => divide(10, 0), { message: 'Cannot divide by zero' });
    assert.throws(() => sqrt(-9), {
      message: 'Cannot calculate square root of a negative number',
    });
    assert.throws(() => percentage(10, 0), {
      message: 'Total cannot be zero for percentage',
    });
    assert.throws(() => add('10', 5), {
      message: 'First operand must be a valid finite number',
    });
  });

  it('records, limits, and clears calculation history', () => {
    const history = createHistory(3);
    history.record('10 + 5 = 15');
    history.record('2 ^ 5 = 32');
    history.record('sqrt(81) = 9');
    history.record('20 / 4 = 5');

    assert.deepEqual(history.getAll(), [
      '20 / 4 = 5',
      'sqrt(81) = 9',
      '2 ^ 5 = 32',
    ]);

    history.clear();
    assert.deepEqual(history.getAll(), []);
  });
});
