const ALLOWED_EXPRESSION_PATTERN = /^[\d+\-*/().%\s]+$/;
const OPERATORS = new Set(["+", "-", "*", "/"]);

type Token = number | string;

const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
};

export function validateExpression(expression: string): void {
  if (!expression.trim() || !ALLOWED_EXPRESSION_PATTERN.test(expression)) {
    throw new Error("Expressão inválida. Verifique o cálculo digitado.");
  }
}

function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let currentNumber = "";
  let previousToken: Token | null = null;

  const pushNumber = () => {
    if (!currentNumber) {
      return;
    }

    const value = Number(currentNumber);

    if (!Number.isFinite(value)) {
      throw new Error("Expressão inválida. Verifique o cálculo digitado.");
    }

    tokens.push(value);
    previousToken = value;
    currentNumber = "";
  };

  for (const character of expression.replaceAll(/\s/g, "")) {
    const isUnaryMinus =
      character === "-" &&
      currentNumber === "" &&
      (previousToken === null ||
        (typeof previousToken === "string" &&
          (OPERATORS.has(previousToken) || previousToken === "(")));

    if (/\d|\./.test(character) || isUnaryMinus) {
      currentNumber += character;
      continue;
    }

    pushNumber();

    if (character === "%") {
      const lastToken = tokens.pop();

      if (typeof lastToken !== "number") {
        throw new Error("Expressão inválida. Verifique o cálculo digitado.");
      }

      const percentValue = lastToken / 100;
      tokens.push(percentValue);
      previousToken = percentValue;
      continue;
    }

    if (OPERATORS.has(character) || character === "(" || character === ")") {
      tokens.push(character);
      previousToken = character;
      continue;
    }

    throw new Error("Expressão inválida. Verifique o cálculo digitado.");
  }

  pushNumber();
  return tokens;
}

function toReversePolishNotation(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const operators: string[] = [];

  for (const token of tokens) {
    if (typeof token === "number") {
      output.push(token);
      continue;
    }

    if (OPERATORS.has(token)) {
      while (
        operators.length > 0 &&
        OPERATORS.has(operators.at(-1) ?? "") &&
        precedence[operators.at(-1) ?? ""] >= precedence[token]
      ) {
        output.push(operators.pop() as string);
      }

      operators.push(token);
      continue;
    }

    if (token === "(") {
      operators.push(token);
      continue;
    }

    if (token === ")") {
      while (operators.length > 0 && operators.at(-1) !== "(") {
        output.push(operators.pop() as string);
      }

      if (operators.pop() !== "(") {
        throw new Error("Expressão inválida. Verifique o cálculo digitado.");
      }
    }
  }

  while (operators.length > 0) {
    const operator = operators.pop() as string;

    if (operator === "(" || operator === ")") {
      throw new Error("Expressão inválida. Verifique o cálculo digitado.");
    }

    output.push(operator);
  }

  return output;
}

function evaluateReversePolishNotation(tokens: Token[]): number {
  const stack: number[] = [];

  for (const token of tokens) {
    if (typeof token === "number") {
      stack.push(token);
      continue;
    }

    const right = stack.pop();
    const left = stack.pop();

    if (left === undefined || right === undefined) {
      throw new Error("Expressão inválida. Verifique o cálculo digitado.");
    }

    if (token === "/" && right === 0) {
      throw new Error("Não é possível dividir por zero.");
    }

    const resultByOperator: Record<string, number> = {
      "+": left + right,
      "-": left - right,
      "*": left * right,
      "/": left / right,
    };

    stack.push(resultByOperator[token]);
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) {
    throw new Error("Expressão inválida. Verifique o cálculo digitado.");
  }

  return stack[0];
}

export function calculateExpression(expression: string): number {
  validateExpression(expression);

  const tokens = tokenize(expression);
  const reversePolishNotation = toReversePolishNotation(tokens);

  return evaluateReversePolishNotation(reversePolishNotation);
}

export function formatCalculatorResult(value: number): string {
  return Number.isInteger(value)
    ? String(value)
    : Number(value.toFixed(10)).toString();
}
