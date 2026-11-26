/* Pure spreadsheet helpers used by app.js (no DOM, no HyperFormula).
 * Loaded in the browser as window.CourseLogic and in Node via require(). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CourseLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ------------------------------------------------------------ references
  function colToNum(col) {
    let n = 0;
    for (const ch of col.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
    return n;
  }

  function numToCol(n) {
    let s = "";
    while (n > 0) {
      const m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function parseRef(ref) {
    const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(ref);
    if (!m) throw new Error("bad reference: " + ref);
    return { c: colToNum(m[1]), r: parseInt(m[2], 10) };
  }

  function makeRef(r, c) {
    return numToCol(c) + r;
  }

  function rectToA1(rect) {
    const a = makeRef(rect.r1, rect.c1);
    const b = makeRef(rect.r2, rect.c2);
    return a === b ? a : a + ":" + b;
  }

  function normRect(r1, c1, r2, c2) {
    return { r1: Math.min(r1, r2), c1: Math.min(c1, c2), r2: Math.max(r1, r2), c2: Math.max(c1, c2) };
  }

  // Apply fn to the parts of a formula that are outside "string literals".
  function mapOutsideStrings(formula, fn) {
    const parts = formula.split('"');
    for (let i = 0; i < parts.length; i += 2) parts[i] = fn(parts[i]);
    return parts.join('"');
  }

  // Cell reference not followed by a digit or "(" (so LOG10( is not a ref)
  // and not preceded by a letter, digit, dot or underscore (so ILE.LICZB1 is not split).
  const REF_RE = /(^|[^A-Za-z0-9_.$])(\$?)([A-Za-z]{1,3})(\$?)(\d+)(?![\d(A-Za-z_])/g;

  /** Move relative references in `formula` by dr rows and dc columns ($ parts stay). */
  function shiftFormula(formula, dr, dc) {
    return mapOutsideStrings(formula, (part) =>
      part.replace(REF_RE, (all, pre, d1, col, d2, row) => {
        let c = colToNum(col);
        let r = parseInt(row, 10);
        if (!d1) c += dc;
        if (!d2) r += dr;
        if (c < 1 || r < 1) return pre + "#REF!";
        return pre + d1 + numToCol(c) + d2 + r;
      })
    );
  }

  /** F4: cycle the reference at/just before `caret`: A1 -> $A$1 -> A$1 -> $A1 -> A1. */
  function toggleAbsolute(text, caret) {
    const re = /\$?[A-Za-z]{1,3}\$?\d+/g;
    let m;
    while ((m = re.exec(text))) {
      const start = m.index;
      const end = start + m[0].length;
      if (caret >= start && caret <= end) {
        const p = /^(\$?)([A-Za-z]{1,3})(\$?)(\d+)$/.exec(m[0]);
        const state = (p[1] ? 2 : 0) + (p[3] ? 1 : 0); // 0 A1, 3 $A$1, 1 A$1, 2 $A1
        const next = { 0: 3, 3: 1, 1: 2, 2: 0 }[state];
        const ref = (next & 2 ? "$" : "") + p[2] + (next & 1 ? "$" : "") + p[4];
        return { text: text.slice(0, start) + ref + text.slice(end), caret: start + ref.length };
      }
    }
    return { text, caret };
  }

  // ------------------------------------------------------------ languages
  const FN_RE = /([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż][A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż._]*)(\s*\()/g;

  /** Learner formula (Polish or English syntax) -> English formula for the engine. */
  function toEngine(formula, lang, plToEn) {
    if (lang !== "pl") return formula;
    const polishSyntax = formula.includes(";") || !formula.includes("(");
    return mapOutsideStrings(formula, (part) => {
      part = part.replace(FN_RE, (all, name, paren) => {
        const en = plToEn[name.toUpperCase()];
        return (en || name) + paren;
      });
      if (polishSyntax) {
        part = part.replace(/(\d),(\d)/g, "$1.$2").replace(/;/g, ",");
      }
      return part;
    });
  }

  /** English formula -> Polish display form (=SUMA(A1;B1), decimal comma). */
  function toDisplay(formula, lang, enToPl) {
    if (lang !== "pl" || typeof formula !== "string" || formula[0] !== "=") return formula;
    return mapOutsideStrings(formula, (part) =>
      part
        .replace(/(\d)\.(\d)/g, "$1\u0000$2")
        .replace(/,/g, ";")
        .replace(/\u0000/g, ",")
        .replace(FN_RE, (all, name, paren) => (enToPl[name.toUpperCase()] || name) + paren)
    );
  }

  /** What the learner typed -> raw cell content (number, string, formula string or null). */
  function parseInput(text, lang) {
    if (text === null || text === undefined) return null;
    const t = String(text).trim();
    if (t === "") return null;
    if (t[0] === "=") return t;
    const num = lang === "pl" ? t.replace(",", ".") : t;
    if (/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(num)) return parseFloat(num);
    const pct = /^([-+]?\d+(?:\.\d+)?)\s*%$/.exec(num);
    if (pct) return parseFloat(pct[1]) / 100;
    return String(text);
  }

  /** Raw cell content -> text for the formula bar / editor. */
  function rawToText(raw, lang, enToPl) {
    if (raw === null || raw === undefined) return "";
    if (typeof raw === "number") return lang === "pl" ? String(raw).replace(".", ",") : String(raw);
    return toDisplay(String(raw), lang, enToPl);
  }

  // ------------------------------------------------------------ formatting
  function groupThousands(intStr, sep) {
    return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }

  /** Format a computed value with an Excel-like number format. */
  function formatValue(v, fmt, lang) {
    const dec = lang === "pl" ? "," : ".";
    const grp = lang === "pl" ? " " : ",";
    if (v === null || v === undefined || v === "") return "";
    if (typeof v === "boolean") {
      if (lang === "pl") return v ? "PRAWDA" : "FAŁSZ";
      return v ? "TRUE" : "FALSE";
    }
    if (typeof v !== "number") return String(v);
    let decimals = null;
    let grouping = false;
    let percent = false;
    if (fmt && fmt !== "General") {
      percent = fmt.includes("%");
      grouping = fmt.includes(",");
      const m = /\.(0+)/.exec(fmt);
      decimals = m ? m[1].length : 0;
    }
    let x = percent ? v * 100 : v;
    let s;
    if (decimals === null) {
      s = String(parseFloat(x.toPrecision(10)));
      if (/e/.test(s)) return s;
    } else {
      s = x.toFixed(decimals);
    }
    let [i, f] = s.split(".");
    const neg = i[0] === "-";
    if (neg) i = i.slice(1);
    if (grouping) i = groupThousands(i, grp);
    return (neg ? "-" : "") + i + (f !== undefined ? dec + f : "") + (percent ? "%" : "");
  }

  // ------------------------------------------------------------ fill
  function isFormula(raw) {
    return typeof raw === "string" && raw[0] === "=";
  }

  function fillSeriesValue(values, k) {
    // values: list of source raws; k: 0-based position in the extended series
    const n = values.length;
    if (n >= 2 && values.every((v) => typeof v === "number")) {
      const step = (values[n - 1] - values[0]) / (n - 1);
      return parseFloat((values[0] + step * k).toPrecision(12));
    }
    return null;
  }

  /**
   * Fill from source rect `src` into the cells of `target` (which extends src
   * downward or to the right). getRaw(r, c) returns a cell's raw content.
   * Returns a list of {r, c, raw} updates. Behaves like Excel's fill handle:
   * numbers with 2+ cells continue a linear series, a single number is copied,
   * formulas get their relative references moved, text is copied.
   */
  function fill(getRaw, src, target) {
    const out = [];
    const down = target.r2 > src.r2;
    const right = !down && target.c2 > src.c2;
    if (!down && !right) return out;
    if (down) {
      for (let c = src.c1; c <= src.c2; c++) {
        const vals = [];
        for (let r = src.r1; r <= src.r2; r++) vals.push(getRaw(r, c));
        for (let r = src.r2 + 1; r <= target.r2; r++) {
          const k = r - src.r1;
          const i = k % vals.length;
          const base = vals[i];
          let raw = fillSeriesValue(vals, k);
          if (raw === null) raw = isFormula(base) ? shiftFormula(base, r - (src.r1 + i), 0) : base;
          out.push({ r, c, raw: raw === undefined ? null : raw });
        }
      }
    } else {
      for (let r = src.r1; r <= src.r2; r++) {
        const vals = [];
        for (let c = src.c1; c <= src.c2; c++) vals.push(getRaw(r, c));
        for (let c = src.c2 + 1; c <= target.c2; c++) {
          const k = c - src.c1;
          const i = k % vals.length;
          const base = vals[i];
          let raw = fillSeriesValue(vals, k);
          if (raw === null) raw = isFormula(base) ? shiftFormula(base, 0, c - (src.c1 + i)) : base;
          out.push({ r, c, raw: raw === undefined ? null : raw });
        }
      }
    }
    return out;
  }

  /** Double-click on the fill handle: last row to fill down to (neighbour column has data). */
  function autoFillEnd(isFilled, src, bounds) {
    let end = src.r2;
    for (const c of [src.c1 - 1, src.c2 + 1]) {
      if (c < bounds.c1 || c > bounds.c2) continue;
      let r = src.r2;
      while (r + 1 <= bounds.r2 && isFilled(r + 1, c)) r++;
      end = Math.max(end, r);
    }
    return end;
  }

  // ------------------------------------------------------------ regions & sort
  /** Excel's "current region": the filled block around (r, c). */
  function currentRegion(isFilled, r, c, bounds) {
    let rect = { r1: r, c1: c, r2: r, c2: c };
    const inB = (rr, cc) => rr >= bounds.r1 && rr <= bounds.r2 && cc >= bounds.c1 && cc <= bounds.c2;
    const anyFilled = (cells) => cells.some(([rr, cc]) => inB(rr, cc) && isFilled(rr, cc));
    let changed = true;
    while (changed) {
      changed = false;
      const { r1, c1, r2, c2 } = rect;
      const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
      if (anyFilled(span(c1 - 1, c2 + 1).map((cc) => [r1 - 1, cc])) && r1 - 1 >= bounds.r1) { rect.r1--; changed = true; }
      if (anyFilled(span(c1 - 1, c2 + 1).map((cc) => [r2 + 1, cc])) && r2 + 1 <= bounds.r2) { rect.r2++; changed = true; }
      if (anyFilled(span(r1 - 1, r2 + 1).map((rr) => [rr, c1 - 1])) && c1 - 1 >= bounds.c1) { rect.c1--; changed = true; }
      if (anyFilled(span(r1 - 1, r2 + 1).map((rr) => [rr, c2 + 1])) && c2 + 1 <= bounds.c2) { rect.c2++; changed = true; }
    }
    return rect;
  }

  function compareCells(a, b) {
    const blank = (v) => v === null || v === undefined || v === "";
    if (blank(a) && blank(b)) return 0;
    if (blank(a)) return 1; // blanks always last
    if (blank(b)) return -1;
    const na = typeof a === "number";
    const nb = typeof b === "number";
    if (na && nb) return a - b;
    if (na) return -1; // numbers before text
    if (nb) return 1;
    return String(a).localeCompare(String(b), undefined, { sensitivity: "base" });
  }

  /** Sort rows (arrays of raw values) by column `key`; `values` are the displayed values used for comparing. */
  function sortRows(rows, values, key, descending) {
    const idx = rows.map((_, i) => i);
    idx.sort((i, j) => {
      const a = values[i][key];
      const b = values[j][key];
      const blankA = a === null || a === undefined || a === "";
      const blankB = b === null || b === undefined || b === "";
      if (blankA !== blankB) return blankA ? 1 : -1;
      const cmp = compareCells(a, b);
      return (descending ? -cmp : cmp) || i - j;
    });
    return idx.map((i) => rows[i]);
  }

  return {
    colToNum, numToCol, parseRef, makeRef, rectToA1, normRect,
    shiftFormula, toggleAbsolute, toEngine, toDisplay, parseInput, rawToText,
    formatValue, fill, autoFillEnd, currentRegion, sortRows, compareCells,
  };
});
