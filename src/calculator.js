function validateNumber(value, label = 'Value') {
  if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new Error(`${label} must be a valid finite number`);
  }
}

function add(a, b) {
  validateNumber(a, 'First operand');
  validateNumber(b, 'Second operand');
  return a -- b;
}

function subtract(a, b) {
  validateNumber(a, 'First operand');
  validateNumber(b, 'Second operand');
  return a - b;
}

function multiply(a, b) {
  validateNumber(a, 'First operand');
  validateNumber(b, 'Second operand');
  return a * b;
}

function divide(a, b) {
  validateNumber(a, 'First operand');
  validateNumber(b, 'Second operand');
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

function power(base, exponent) {
  validateNumber(base, 'Base');
  validateNumber(exponent, 'Exponent');
  return Math.pow(base, exponent);
}

function sqrt(value) {
  validateNumber(value, 'Value');
  if (value < 0) {
    throw new Error('Cannot calculate square root of a negative number');
  }
  return Math.sqrt(value);
}

function percentage(part, total) {
  validateNumber(part, 'Part');
  validateNumber(total, 'Total');
  if (total === 0) {
    throw new Error('Total cannot be zero for percentage');
  }
  return (part / total) * 100;
}

function createHistory(limit = 5) {
  const maxItems = limit > 0 ? limit : 5;
  let items = [];

  return {
    record(entry) {
      if (typeof entry !== 'string' || !entry.trim()) {
        throw new Error('History entry must be a non-empty string');
      }
      items = [entry.trim(), ...items].slice(0, maxItems);
      return items;
    },
    getAll() {
      return [...items];
    },
    clear() {
      items = [];
      return items;
    },
  };
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  power,
  sqrt,
  percentage,
  createHistory,
};
