const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

let state = {
  current: '0',
  previous: null,
  operator: null,
  justEvaled: false,
};

function format(num) {
  const n = parseFloat(num);
  if (isNaN(n)) return 'Error';
  // Avoid floating point display noise
  const str = parseFloat(n.toPrecision(12)).toString();
  return str.length > 12 ? parseFloat(n.toFixed(8)).toString() : str;
}

function updateDisplay() {
  resultEl.textContent = state.current;

  if (state.operator && state.previous !== null) {
    const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[state.operator];
    expressionEl.textContent = `${format(state.previous)} ${opSymbol}`;
  } else {
    expressionEl.textContent = '';
  }
}

function highlightOp(op) {
  document.querySelectorAll('.btn.op').forEach(b => b.classList.remove('active'));
  if (op) {
    document.querySelectorAll('[data-op]').forEach(b => {
      if (b.dataset.op === op) b.classList.add('active');
    });
  }
}

function inputDigit(digit) {
  if (state.justEvaled) {
    state.current = digit;
    state.justEvaled = false;
  } else if (state.current === '0') {
    state.current = digit;
  } else if (state.current.length < 12) {
    state.current += digit;
  }
}

function inputDot() {
  if (state.justEvaled) {
    state.current = '0.';
    state.justEvaled = false;
    return;
  }
  if (!state.current.includes('.')) {
    state.current += '.';
  }
}

function inputOperator(op) {
  const curr = parseFloat(state.current);

  if (state.operator && !state.justEvaled) {
    // Chain: evaluate the pending operation first
    const prev = parseFloat(state.previous);
    state.current = String(calculate(prev, curr, state.operator));
  }

  state.previous = state.current;
  state.operator = op;
  state.justEvaled = false;

  // Next digit input will replace current
  state.justEvaled = true;
  highlightOp(op);
}

function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? 'Error' : a / b;
    default: return b;
  }
}

function evaluate() {
  if (!state.operator || state.previous === null) return;

  const a = parseFloat(state.previous);
  const b = parseFloat(state.current);
  const raw = calculate(a, b, state.operator);

  state.current = raw === 'Error' ? 'Error' : format(raw);
  expressionEl.textContent = `${format(a)} ${{ '+': '+', '-': '−', '*': '×', '/': '÷' }[state.operator]} ${format(b)} =`;
  state.previous = null;
  state.operator = null;
  state.justEvaled = true;
  highlightOp(null);
}

function clear() {
  state = { current: '0', previous: null, operator: null, justEvaled: false };
  highlightOp(null);
}

function toggleSign() {
  if (state.current === '0' || state.current === 'Error') return;
  state.current = state.current.startsWith('-')
    ? state.current.slice(1)
    : '-' + state.current;
}

function percent() {
  const val = parseFloat(state.current);
  if (isNaN(val)) return;
  state.current = format(val / 100);
}

// Event listeners
document.querySelectorAll('[data-digit]').forEach(btn => {
  btn.addEventListener('click', () => {
    inputDigit(btn.dataset.digit);
    updateDisplay();
  });
});

document.querySelectorAll('[data-op]').forEach(btn => {
  btn.addEventListener('click', () => {
    inputOperator(btn.dataset.op);
    updateDisplay();
  });
});

document.querySelectorAll('[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    switch (btn.dataset.action) {
      case 'clear':   clear();       break;
      case 'sign':    toggleSign();  break;
      case 'percent': percent();     break;
      case 'dot':     inputDot();    break;
      case 'equals':  evaluate();    break;
    }
    updateDisplay();
  });
});

// Keyboard support
document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') { inputDigit(e.key); updateDisplay(); }
  else if (e.key === '.') { inputDot(); updateDisplay(); }
  else if (['+', '-', '*', '/'].includes(e.key)) { inputOperator(e.key); updateDisplay(); }
  else if (e.key === 'Enter' || e.key === '=') { evaluate(); updateDisplay(); }
  else if (e.key === 'Escape') { clear(); updateDisplay(); }
  else if (e.key === 'Backspace') {
    if (!state.justEvaled && state.current.length > 1) {
      state.current = state.current.slice(0, -1);
    } else {
      state.current = '0';
    }
    updateDisplay();
  }
});

updateDisplay();
