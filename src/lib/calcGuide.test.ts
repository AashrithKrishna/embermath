import { describe, expect, it } from "vitest"
import katex from "katex"
import { GUIDE } from "./calcGuide"

describe("calculator guide", () => {
  const lines = GUIDE.flatMap((s) => s.entries.flatMap((e) => e.latex.map((l) => [e.task, l] as const)))

  it("has entries", () => {
    expect(lines.length).toBeGreaterThan(20)
  })

  it.each(lines)("%s renders in KaTeX: %s", (_task, latex) => {
    expect(() => katex.renderToString(latex, { throwOnError: true, strict: "error" })).not.toThrow()
  })

  it("keeps balanced braces and no stray $", () => {
    for (const [, l] of lines) {
      expect(l).not.toContain("$")
      expect([...l].filter((c) => c === "{").length).toBe([...l].filter((c) => c === "}").length)
    }
  })
})
