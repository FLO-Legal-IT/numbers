import {
  create,
  evaluateDependencies,
  addDependencies,
  subtractDependencies,
  multiplyDependencies,
  divideDependencies,
  // @ts-ignore
} from  'mathjs/number';

// Create a minimal math.js instance
const math = create({
  evaluateDependencies,
  addDependencies,
  subtractDependencies,
  multiplyDependencies,
  divideDependencies,
});

export function validateFormula(
  expr: string,
  allowedVars: string[],
): string[] {
  const errorMessages: string[] = [];
  try {
    const vars = new Set(allowedVars);
    const node = math.parse(expr);

    node.traverse((n: any) => {
      if (n.isSymbolNode && !vars.has(n.name)) {
        errorMessages.push(`'${n.name}' is geen geldige variable`);
      }
      if (n.isOperatorNode && !["+", "-", "*", "/"].includes(n.op)) {
        errorMessages.push(`'${n.op}' is geen geldige operator`)
      }
    });
  } catch(e: any) {
    errorMessages.push(e.message);
  }
  return errorMessages;
}

/**
 * Returns list of currently used vars in formula, or null when formula cannot
 * be parsed
 * @param expr
 */
export function getUsedVars(expr: string): string[] {
  try {
    const node = math.parse(expr);
    const vars: string[] = [];
    node.traverse((n: any) => {
      if (n.isSymbolNode) {
        vars.push(n.name);
      }
    });
    return vars;
  } catch(e) {
    return [];
  }
}


/**
 * Evaluate a math expression with a fixed variable scope
 * nb. use validateFormula first
 */
export function evalFormula(
  expression: string,
  scope: Record<string, number>,
): number {
  return math.evaluate(expression, scope);
}
