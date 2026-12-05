const buttonContainer = document.getElementById("container");
const equalsBtn = document.getElementById("button");
const clearBtn = document.getElementById("clear");
const theInput = document.getElementById("input");
const numberSet = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "-", "+", "/", "*"];
const STORAGE_KEY = "calcValue";

// restore the last saved value
try {
  theInput.value = localStorage.getItem(STORAGE_KEY) || "";
} catch (err) {
  theInput.value = "";
}

// build the number/operator buttons
buttonContainer.innerHTML = numberSet
  .map((n) => `<button type="button" data-value="${n}">${n}</button>`)
  .join("");

buttonContainer.addEventListener("click", (e) => {
  const value = e.target.dataset.value;
  if (value) append(value);
});

equalsBtn.addEventListener("click", calculate);
clearBtn.addEventListener("click", clearData);

// keyboard support: digits, operators, Enter, Backspace, Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    if (theInput.value === "Error") theInput.value = "";
    else theInput.value = theInput.value.slice(0, -1);
    saveValue();
  } else if (e.key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Escape") {
    clearData();
  } else if (numberSet.map(String).includes(e.key)) {
    append(e.key);
  }
});

function saveValue() {
  try {
    if (theInput.value === "Error") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theInput.value);
  } catch (err) {}
}

function append(value) {
  if (theInput.value === "Error") theInput.value = "";
  theInput.value += value;
  saveValue();
}

// Safe evaluator (Manifest V3 blocks eval(), so we parse the math ourselves)
function evaluate(expr) {
  const tokens = expr.match(/\d+\.?\d*|[-+*/]/g);
  if (!tokens || tokens.join("") !== expr) throw new Error("bad input");
  let pos = 0;

  function factor() {
    const t = tokens[pos++];
    if (t === "-") return -factor();
    if (t === "+") return factor();
    if (t === undefined || /[*/]/.test(t)) throw new Error("syntax");
    return parseFloat(t);
  }
  function term() {
    let v = factor();
    while (tokens[pos] === "*" || tokens[pos] === "/") {
      const op = tokens[pos++];
      const r = factor();
      if (op === "/" && r === 0) throw new Error("div by zero");
      v = op === "*" ? v * r : v / r;
    }
    return v;
  }
  function expression() {
    let v = term();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const op = tokens[pos++];
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }

  const result = expression();
  if (pos < tokens.length) throw new Error("syntax");
  return result;
}

function calculate() {
  if (!theInput.value) return;
  try {
    const result = evaluate(theInput.value);
    theInput.value = String(parseFloat(result.toPrecision(12))); // tidy 0.1+0.2
  } catch (err) {
    theInput.value = "Error";
  }
  saveValue();
}

function clearData() {
  theInput.value = "";
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {}
}
