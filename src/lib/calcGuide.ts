/**
 * The calculator guide: how to do the usual fx-CG100 jobs in Desmos.
 *
 * Every `latex` line is inserted into Desmos as-is and shown through KaTeX, so
 * calcGuide.test.ts renders each one; a line that KaTeX rejects fails the build.
 * `where` says which Desmos calculator understands it (checked in Desmos v1.9:
 * the scientific one has no calculus, log bases, distributions or lists).
 */
export interface GuideEntry {
  task: string
  /** What you would reach for on the fx-CG100. */
  cg: string
  /** What to type in Desmos (typing these turns into the symbol). */
  keys?: string
  latex: string[]
  where: "calc" | "graph"
}

export interface GuideSection {
  title: string
  entries: GuideEntry[]
}

export const GUIDE: GuideSection[] = [
  {
    title: "Everyday arithmetic",
    entries: [
      { task: "Fraction", cg: "Fraction template", keys: "/", latex: ["\\frac{3}{4}+\\frac{1}{6}"], where: "calc" },
      { task: "Power", cg: "x^□ key", keys: "^", latex: ["2^{10}"], where: "calc" },
      { task: "Square root", cg: "√ key", keys: "sqrt", latex: ["\\sqrt{50}"], where: "calc" },
      { task: "Any root", cg: "ˣ√ key", keys: "nthroot", latex: ["\\sqrt[3]{27}"], where: "calc" },
      { task: "Standard form", cg: "×10^x key", keys: "*10^", latex: ["6.02\\cdot10^{23}\\cdot0.25"], where: "calc" },
      { task: "Pi", cg: "π key", keys: "pi", latex: ["2\\pi\\cdot0.3"], where: "calc" },
      { task: "Absolute value", cg: "Abs in the catalog", keys: "|", latex: ["\\left|-3.5\\right|"], where: "calc" },
      { task: "Round to 2 d.p.", cg: "Rnd / Fix setting", keys: "round(", latex: ["\\operatorname{round}(2.5671,2)"], where: "calc" },
      { task: "Store a value", cg: "→ (store) key", keys: "a=", latex: ["a=9.81", "a\\cdot2.5"], where: "calc" },
    ],
  },
  {
    title: "Trig, logs and exponentials",
    entries: [
      { task: "Sine (check DEG or RAD first)", cg: "Angle setting", keys: "sin", latex: ["\\sin(30)"], where: "calc" },
      { task: "Inverse sine", cg: "SHIFT sin", keys: "arcsin", latex: ["\\arcsin(0.5)"], where: "calc" },
      { task: "Natural log", cg: "ln key", keys: "ln", latex: ["\\ln(2)"], where: "calc" },
      { task: "Log base 10", cg: "log key", keys: "log", latex: ["\\log(1000)"], where: "calc" },
      { task: "e to a power", cg: "SHIFT ln", keys: "e^", latex: ["e^{-0.5}"], where: "calc" },
      { task: "Log, any base", cg: "logab template", keys: "log_", latex: ["\\log_{2}(8)"], where: "graph" },
    ],
  },
  {
    title: "Counting and data",
    entries: [
      { task: "Factorial", cg: "x! in the catalog", keys: "!", latex: ["5!"], where: "calc" },
      { task: "Combinations", cg: "nCr", keys: "nCr(", latex: ["\\operatorname{nCr}(10,3)"], where: "calc" },
      { task: "Permutations", cg: "nPr", keys: "nPr(", latex: ["\\operatorname{nPr}(10,3)"], where: "calc" },
      { task: "Mean", cg: "Statistics, 1-Var", keys: "mean(", latex: ["\\operatorname{mean}(4,8,15,16)"], where: "calc" },
      { task: "Std deviation σx (population)", cg: "Statistics, 1-Var σx", keys: "stdevp(", latex: ["\\operatorname{stdevp}(4,8,15,16)"], where: "calc" },
      { task: "Std deviation sx (sample)", cg: "Statistics, 1-Var sx", keys: "stdev(", latex: ["\\operatorname{stdev}(4,8,15,16)"], where: "calc" },
      { task: "Median and quartile", cg: "Statistics, 1-Var", keys: "median(", latex: ["L_{1}=\\left[3,7,8,12,15,21\\right]", "\\operatorname{median}(L_{1})", "\\operatorname{quartile}(L_{1},1)"], where: "graph" },
      { task: "Linear regression and r", cg: "Statistics, a+bx", keys: "~", latex: ["X=\\left[1,2,3,4,5\\right]", "Y=\\left[2.1,3.9,6.2,7.8,10.1\\right]", "Y\\sim aX+b"], where: "graph" },
    ],
  },
  {
    title: "Distributions",
    entries: [
      { task: "Normal probability", cg: "Distribution, Normal CD", keys: "normaldist(", latex: ["\\operatorname{normaldist}(50,8).\\operatorname{cdf}(42,60)"], where: "graph" },
      { task: "Inverse normal", cg: "Distribution, Inverse Normal", keys: "normaldist(", latex: ["\\operatorname{normaldist}(0,1).\\operatorname{inversecdf}(0.975)"], where: "graph" },
      { task: "Binomial P(X = k)", cg: "Distribution, Binomial PD", keys: "binomialdist(", latex: ["\\operatorname{binomialdist}(12,0.3).\\operatorname{pdf}(4)"], where: "graph" },
      { task: "Binomial P(X ≤ k)", cg: "Distribution, Binomial CD", keys: "binomialdist(", latex: ["\\operatorname{binomialdist}(12,0.3).\\operatorname{cdf}(4)"], where: "graph" },
      { task: "Poisson P(X = k)", cg: "Distribution, Poisson PD", keys: "poissondist(", latex: ["\\operatorname{poissondist}(3).\\operatorname{pdf}(2)"], where: "graph" },
    ],
  },
  {
    title: "Calculus, sums and solving",
    entries: [
      { task: "Derivative at a point", cg: "d/dx template", keys: "f(x)=  then f'(", latex: ["f(x)=x^{3}-4x", "f'(2)"], where: "graph" },
      { task: "Definite integral", cg: "∫dx template", keys: "int", latex: ["\\int_{0}^{2}x^{2}e^{-x}dx"], where: "graph" },
      { task: "Sum of a series", cg: "Σ template", keys: "sum", latex: ["\\sum_{n=1}^{10}3\\cdot2^{n-1}"], where: "graph" },
      { task: "Solve an equation", cg: "Equation, Polynomial / Solver", keys: "y=", latex: ["y=x^{3}-2x-5"], where: "graph" },
      { task: "Simultaneous equations", cg: "Equation, Simultaneous", keys: "x and y", latex: ["2x+3y=7", "x-y=1"], where: "graph" },
      { task: "Intersection of two curves", cg: "G-Solve, Intersection", keys: "y=", latex: ["y=e^{x}", "y=x+2"], where: "graph" },
    ],
  },
]

/** Typing shortcuts that work anywhere in Desmos. */
export const TYPING_TIPS: { keys: string; does: string }[] = [
  { keys: "/", does: "starts a fraction" },
  { keys: "^", does: "raises to a power; → leaves it" },
  { keys: "_", does: "subscript, e.g. x_1" },
  { keys: "*", does: "multiplies (shown as ·)" },
  { keys: "sqrt  nthroot  pi  theta", does: "become √, ⁿ√, π, θ as you type" },
  { keys: "ans", does: "previous answer (scientific)" },
  { keys: "RAD DEG", does: "angle unit switch on the keypad" },
  { keys: "Enter", does: "new line, keeps the answer above" },
  { keys: "Ctrl Z", does: "undo" },
]

/** Hints for each "where": the graph calculator handles more, the scientific one is faster for arithmetic. */
export const WHERE_LABEL = { calc: "Scientific", graph: "Graph" } as const
