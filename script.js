const expressionInput = document.getElementById("expression");
const postfixOutput = document.getElementById("postfix");
const answerOutput = document.getElementById("answer");
const conversionBody = document.getElementById("conversionSteps");
const evaluationBody = document.getElementById("evaluationSteps");
const errorBox = document.getElementById("error");

const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3 };
const operators = new Set(Object.keys(precedence));

function tokenize(expression) {
  const tokens = [];
  let i = 0;
  while (i < expression.length) {
    const ch = expression[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let number = "";
      let dots = 0;
      while (i < expression.length && /[0-9.]/.test(expression[i])) {
        if (expression[i] === ".") dots++;
        number += expression[i++];
      }
      if (dots > 1 || number === ".") throw new Error(`Invalid number: ${number}`);
      tokens.push(number);
      continue;
    }
    if ("+-*/%^()".includes(ch)) { tokens.push(ch); i++; continue; }
    throw new Error(`Invalid character: "${ch}". Use numbers and +, -, *, /, %, ^, parentheses.`);
  }
  if (!tokens.length) throw new Error("Please enter an expression.");
  return tokens;
}

function isNumber(token) { return !Number.isNaN(Number(token)); }
function isUnaryMinus(tokens, index) {
  return tokens[index] === "-" && (index === 0 || tokens[index - 1] === "(" || operators.has(tokens[index - 1]));
}

function convertToPostfix(tokens) {
  // Convert unary minus into 0 - value, which is supported by the normal stack algorithm.
  const normalized = [];
  tokens.forEach((token, i) => {
    if (isUnaryMinus(tokens, i)) normalized.push("0");
    normalized.push(token);
  });

  const output = [];
  const stack = [];
  const rows = [];
  for (const token of normalized) {
    let action;
    if (isNumber(token)) {
      output.push(token); action = "Add number to output";
    } else if (token === "(") {
      stack.push(token); action = "Push ( onto stack";
    } else if (token === ")") {
      while (stack.length && stack[stack.length - 1] !== "(") output.push(stack.pop());
      if (!stack.length) throw new Error("Mismatched parentheses: missing opening parenthesis.");
      stack.pop(); action = "Pop until ( is found";
    } else if (operators.has(token)) {
      while (stack.length && operators.has(stack[stack.length - 1])) {
        const top = stack[stack.length - 1];
        const shouldPop = precedence[top] > precedence[token] ||
          (precedence[top] === precedence[token] && token !== "^");
        if (!shouldPop) break;
        output.push(stack.pop());
      }
      stack.push(token); action = "Push operator (pop higher/equal precedence first)";
    }
    rows.push({ token, action, stack: stack.join(" ") || "—", output: output.join(" ") || "—" });
  }
  while (stack.length) {
    const op = stack.pop();
    if (op === "(") throw new Error("Mismatched parentheses: missing closing parenthesis.");
    output.push(op);
  }
  rows.push({ token:"END", action:"Pop remaining operators", stack:"—", output:output.join(" ") });
  return { postfix: output, rows };
}

function evaluatePostfix(postfix) {
  const stack = [];
  const rows = [];
  for (const token of postfix) {
    if (isNumber(token)) {
      stack.push(Number(token));
      rows.push({ token, operation:"Push number", stack:formatStack(stack) });
    } else if (operators.has(token)) {
      if (stack.length < 2) throw new Error("Invalid expression: an operator does not have enough operands.");
      const b = stack.pop();
      const a = stack.pop();
      let value;
      switch (token) {
        case "+": value = a + b; break;
        case "-": value = a - b; break;
        case "*": value = a * b; break;
        case "/":
          if (b === 0) throw new Error("Cannot divide by zero.");
          value = a / b; break;
        case "%":
          if (b === 0) throw new Error("Cannot take remainder with zero.");
          value = a % b; break;
        case "^": value = Math.pow(a, b); break;
      }
      if (!Number.isFinite(value)) throw new Error("The calculation produced an invalid or excessively large result.");
      stack.push(value);
      rows.push({ token, operation:`${formatNumber(a)} ${token} ${formatNumber(b)} = ${formatNumber(value)}`, stack:formatStack(stack) });
    } else {
      throw new Error(`Invalid postfix token: ${token}`);
    }
  }
  if (stack.length !== 1) throw new Error("Invalid expression: please check the operators and operands.");
  return { result: stack[0], rows };
}

function formatNumber(n) {
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toPrecision(12)));
}
function formatStack(stack) { return stack.length ? stack.map(formatNumber).join(", ") : "—"; }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
}
function renderRows(body, rows, columns) {
  body.innerHTML = rows.map(row => `<tr>${columns.map(key => `<td>${escapeHTML(row[key])}</td>`).join("")}</tr>`).join("");
}

function calculate() {
  errorBox.textContent = "";
  const expression = expressionInput.value.trim();
  try {
    const tokens = tokenize(expression);
    const converted = convertToPostfix(tokens);
    const evaluated = evaluatePostfix(converted.postfix);
    postfixOutput.textContent = converted.postfix.join(" ");
    postfixOutput.classList.remove("placeholder");
    answerOutput.textContent = formatNumber(evaluated.result);
    answerOutput.classList.remove("placeholder");
    renderRows(conversionBody, converted.rows, ["token", "action", "stack", "output"]);
    renderRows(evaluationBody, evaluated.rows, ["token", "operation", "stack"]);
  } catch (error) {
    errorBox.textContent = error.message;
    postfixOutput.textContent = "Unable to convert expression.";
    answerOutput.textContent = "—";
    postfixOutput.classList.add("placeholder");
    answerOutput.classList.add("placeholder");
    conversionBody.innerHTML = '<tr><td colspan="4" class="empty">Correct the expression and try again.</td></tr>';
    evaluationBody.innerHTML = '<tr><td colspan="3" class="empty">No evaluation available.</td></tr>';
  }
}

document.getElementById("calculateBtn").addEventListener("click", calculate);
expressionInput.addEventListener("keydown", event => { if (event.key === "Enter") calculate(); });
document.querySelectorAll(".example").forEach(button => {
  button.addEventListener("click", () => { expressionInput.value = button.dataset.value.trim(); calculate(); });
});
document.getElementById("clearBtn").addEventListener("click", () => {
  expressionInput.value = "";
  errorBox.textContent = "";
  postfixOutput.textContent = "Your postfix expression will appear here.";
  answerOutput.textContent = "—";
  postfixOutput.classList.add("placeholder");
  answerOutput.classList.add("placeholder");
  conversionBody.innerHTML = '<tr><td colspan="4" class="empty">Steps will appear after calculation.</td></tr>';
  evaluationBody.innerHTML = '<tr><td colspan="3" class="empty">Steps will appear after calculation.</td></tr>';
  expressionInput.focus();
});
expressionInput.value = "(12 + 3) * 4 - 8 / 2";
calculate();
