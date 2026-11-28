const fs = require('fs'), assert = require('assert'), vm = require('vm');
const code = fs.readFileSync('c:/Users/user/Desktop/masa2il/OS/script.js', 'utf8');
const storage = {};
global.localStorage = { getItem: k => k in storage ? storage[k] : null, setItem: (k,v) => storage[k]=String(v), removeItem: k => delete storage[k] };
global.sessionStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
const elements = {};
function makeEl(tag, id) {
  const el = { tagName: tag.toUpperCase(), id: id||'', className:'', dataset:{}, style:{}, children:[], textContent:'', innerHTML:'', value:'', attributes:{},
    classList: { _s:new Set(), add(...c){c.forEach(x=>this._s.add(x))}, remove(...c){c.forEach(x=>this._s.delete(x))}, toggle(c,f){f===undefined?(this._s.has(c)?this._s.delete(c):this._s.add(c)):(f?this._s.add(c):this._s.delete(c))}, contains(c){return this._s.has(c)} },
    addEventListener(){}, appendChild(c){this.children.push(c)}, append(c){this.children.push(c)}, querySelector(){return makeEl('div')}, querySelectorAll(){return []}, getAttribute(a){return this.attributes[a]||null}, setAttribute(a,v){this.attributes[a]=v}, remove(){}
  };
  if (id) elements[id] = el;
  return el;
}
['ms-face','ms-timer','ms-mine-count','ms-grid','ms-flag-toggle','wordle-mode-daily','wordle-mode-random','wordle-msg','wordle-board','wordle-keyboard','g2048-board','g2048-score','g2048-best','g2048-overlay','g2048-overlay-text','g2048-overlay-actions','windows','boot','lang','tray-lang','subtitle','hero-about-text','hero-projects-text','hero-cv-text','app-icons-grid'].forEach(id => makeEl('div', id));
const keyHandlers = [];
global.window = { innerWidth:1280, innerHeight:800, matchMedia:()=>({matches:false}), addEventListener:(ev,fn)=>{if(ev==='keydown')keyHandlers.push(fn)} };
global.document = { body: makeEl('body'), getElementById: id => elements[id]||null, querySelector: sel => sel==='#windows'?elements['windows']:sel==='.window[data-name="games"]'?{style:{display:'flex'}}:makeEl('button'), querySelectorAll:()=>[], createElement:tag=>makeEl(tag), addEventListener:()=>{} };
global.confirm = () => true; global.alert = () => {};
vm.runInThisContext(code);

// Wordle
assert.deepStrictEqual(evaluateWordleGuess('PAPER', 'APPLE'), ['present', 'present', 'correct', 'present', 'absent']);
assert.deepStrictEqual(evaluateWordleGuess('SPEED', 'ERASE'), ['present', 'absent', 'present', 'present', 'absent']);
initWordle(false);
const todayTarget = wordleTarget;
handleWordleKey('A'); handleWordleKey('B'); handleWordleKey('ENTER');
assert.strictEqual(wordleGuesses.length, 0);
handleWordleKey('BACK'); handleWordleKey('BACK');
'ZZZZZ'.split('').forEach(c => handleWordleKey(c)); handleWordleKey('ENTER');
assert.strictEqual(wordleGuesses.length, 0);
for (let i=0;i<5;i++) handleWordleKey('BACK');
elements['wordle-view'] = { style: { display: 'block' } };
elements['g2048-view'] = { style: { display: 'none' } };
for (const ch of todayTarget) keyHandlers[0]({ key: ch.toLowerCase(), ctrlKey:false, metaKey:false, altKey:false, target:{tagName:'BODY'}, preventDefault(){} });
keyHandlers[0]({ key:'Enter', ctrlKey:false, metaKey:false, altKey:false, target:{tagName:'BODY'}, preventDefault(){} });
assert.strictEqual(wordleGuesses.length, 1);
assert.strictEqual(wordleGameOver, true);
restartWordle();
assert.strictEqual(wordleGuesses.length, 0);

// Minesweeper
initMinesweeper('beginner');
handleMsRightClick(0, 0);
assert.strictEqual(msFlagged[0][0], true);
handleMsRightClick(0, 0);
assert.strictEqual(msFlagged[0][0], false);
handleMsLeftClick(4, 4);
assert.notStrictEqual(msBoard[4][4], 'M');
initMinesweeper('expert');
assert.strictEqual(msRows, 16); assert.strictEqual(msCols, 30); assert.strictEqual(msMines, 99);
clearInterval(msTimerInterval);

// 2048
assert.deepStrictEqual(slideAndMerge2048Line([2,2,2,2]), {line:[4,4,0,0], gained:8});
assert.deepStrictEqual(slideAndMerge2048Line([4,2,2,0]), {line:[4,4,0,0], gained:4});
init2048();
g2048Board = [[2,0,0,0],[4,0,0,0],[0,0,0,0],[0,0,0,0]];
g2048Score = 0;
move2048('left');
assert.strictEqual(g2048Board.flat().filter(x=>x>0).length, 2);
move2048('right');
assert.strictEqual(g2048Board[0][3], 2);
assert.strictEqual(g2048Board.flat().filter(x=>x>0).length, 3);

console.log('ALL_UNIT_TESTS_PASSED');
