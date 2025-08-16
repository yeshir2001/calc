// Simple calculator logic
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
let current = '0';
let expr = '';
let lastWasOp = false;

function updateDisplay(){
  expressionEl.textContent = expr || '0';
  resultEl.textContent = current;
}

function inputDigit(d){
  if(lastWasOp){
    current = d;
    lastWasOp = false;
  } else {
    if(current === '0' && d !== '.') current = d;
    else if(d === '.' && current.includes('.')) return;
    else current = current + d;
  }
}

function applyOp(op){
  if(!expr) expr = current + ' ' + op;
  else if(lastWasOp){
    expr = expr.slice(0, -1) + op;
  } else {
    // evaluate
    let safeExpr = expr.replace('×','*').replace('÷','/').replace('−','-') + current;
    try{
      let val = Function('return ' + safeExpr)();
      current = String(val);
      expr = current + ' ' + op;
    }catch(e){
      current = 'Error';
      expr = '';
    }
  }
  lastWasOp = true;
}

function percent(){
  current = String(parseFloat(current) / 100);
}

function toggleSign(){
  current = String(-parseFloat(current));
}

function allClear(){
  current = '0'; expr = ''; lastWasOp = false;
}

function equals(){
  if(!expr) return;
  let safeExpr = expr.replace('×','*').replace('÷','/').replace('−','-') + current;
  try{
    let val = Function('return ' + safeExpr)();
    current = String(val);
    expr = '';
  }catch(e){
    current = 'Error'; expr = '';
  }
}

// Event delegation for buttons
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', ()=>{
    const t = btn.textContent.trim();
    const action = btn.dataset.action;
    if(btn.classList.contains('btn-num')){
      inputDigit(t);
    } else if(btn.classList.contains('btn-op')){
      applyOp(t);
    } else if(action === 'percent') percent();
    else if(action === 'toggle-sign') toggleSign();
    else if(action === 'all-clear') allClear();
    else if(action === 'equals') equals();
    updateDisplay();
  });
});

updateDisplay();

// basic keyboard support
window.addEventListener('keydown', (e)=>{
  if(/\d/.test(e.key)) inputDigit(e.key);
  else if(e.key === '.') inputDigit('.');
  else if(e.key === 'Enter' || e.key === '=') equals();
  else if(e.key === 'Backspace') { current = current.slice(0,-1)||'0' }
  else if(['+','-','*','/'].includes(e.key)){
    let map = {'*':'×','/':'÷','-':'−','+':'+'};
    applyOp(map[e.key]);
  }
  updateDisplay();
});
