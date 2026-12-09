(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function makeOptions(correctStr, candidates, fallbackFn) {
    const cStr = String(correctStr);
    const seen = new Set([cStr]);
    const dist = [];
    for (let i = 0; i < candidates.length && dist.length < 3; i++) {
      const s = String(candidates[i]);
      if (s && s !== "NaN" && s !== "undefined" && !seen.has(s)) {
        seen.add(s);
        dist.push(s);
      }
    }
    let guard = 0;
    while (dist.length < 3 && guard < 40) {
      guard++;
      const alt = String(fallbackFn ? fallbackFn(guard) : guard);
      if (alt && alt !== "NaN" && alt !== "undefined" && !seen.has(alt)) {
        seen.add(alt);
        dist.push(alt);
      }
    }
    return [cStr, dist[0], dist[1], dist[2]];
  }

  const GENERATORS = [
    // ==================== CAP. 4 ====================
    {
      id: "param_cap04_int_div",
      chapterId: "cap-04",
      sectionId: "cap-04-4",
      title: "Divisione tra interi assegnata a double",
      topic: "Divisione intera e conversione implicita",
      keywords: "divisione intera troncamento double cast",
      difficulty: "easy",
      generate() {
        const b = pick([2, 4, 5, 8]);
        const q = randInt(1, 6);
        const rem = randInt(1, b - 1);
        const a = q * b + rem;
        const realVal = a / b;
        const code = `int a = ${a}, b = ${b};\ndouble r = a / b;\nprintf("%.2f", r);`;
        const truncAns = Math.trunc(a / b).toFixed(2);
        const realStr = realVal.toFixed(2);
        const roundStr = Math.round(realVal).toFixed(2);
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il seguente frammento C11?",
          code,
          options: makeOptions(truncAns, [realStr, roundStr, (a % b).toFixed(2), "Errore di compilazione"], (k) => (Math.trunc(a / b) + k).toFixed(2)),
          correct: 0,
          explanation: `Sia a (${a}) sia b (${b}) sono int, quindi a / b esegue prima la divisione intera (= ${Math.trunc(a / b)}, scartando il resto ${rem}) e solo dopo converte il risultato in double (${truncAns}). Per ottenere ${realStr} servirebbe (double)a / b.`,
        };
      },
    },
    {
      id: "param_cap04_cast_trap",
      chapterId: "cap-04",
      sectionId: "cap-04-4",
      title: "Cast dentro vs fuori dalle parentesi",
      topic: "Type casting e precedenza",
      keywords: "cast esplicito double divisione",
      difficulty: "medium",
      generate() {
        const b = pick([2, 4, 5]);
        const a = randInt(2, 5) * b + pick([1, 2, 3].filter((r) => r < b));
        const c = randInt(1, 5);
        const d = pick([2, 4]);
        const part1 = Math.trunc(a / b); // (double)(a / b)
        const part2 = c / d;
        const total = part1 + part2;
        const wrong1 = a / b + part2;
        const wrong2 = part1 + Math.trunc(c / d);
        const wrong3 = a / b + Math.trunc(c / d);
        const ans = total.toFixed(2);
        const code = `int a = ${a}, b = ${b}, c = ${c}, d = ${d};\ndouble x = (double)(a / b) + (double)c / d;\nprintf("%.2f", x);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale output produce il codice seguente?",
          code,
          options: makeOptions(ans, [wrong1.toFixed(2), wrong2.toFixed(2), wrong3.toFixed(2)], (k) => (total + k).toFixed(2)),
          correct: 0,
          explanation: `(double)(a / b) esegue PRIMA la divisione intera ${a} / ${b} = ${part1} e poi la converte in ${part1}.00; invece (double)c / d converte ${c} in double prima di dividere per ${d} (= ${part2.toFixed(2)}). Somma: ${ans}.`,
        };
      },
    },
    {
      id: "param_cap04_precedence",
      chapterId: "cap-04",
      sectionId: "cap-04-3",
      title: "Precedenza aritmetica e resto",
      topic: "Operatori aritmetici e precedenza",
      keywords: "precedenza modulo moltiplicazione divisione",
      difficulty: "medium",
      generate() {
        const a = randInt(2, 9);
        const b = randInt(2, 5);
        const c = randInt(2, 6);
        const d = randInt(6, 17);
        const e = randInt(2, 5);
        const res = a + b * c - Math.trunc(d / e);
        const ltr = Math.trunc(((a + b) * c - d) / e);
        const wrongSub = a + b * (c - Math.trunc(d / e));
        const wrongMod = a + b * c - (d % e);
        const code = `int a = ${a}, b = ${b}, c = ${c}, d = ${d}, e = ${e};\nint res = a + b * c - d / e;\nprintf("%d", res);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore intero viene stampato?",
          code,
          options: makeOptions(res, [ltr, wrongSub, wrongMod, res + 1], (k) => res + k + 2),
          correct: 0,
          explanation: `Moltiplicazione e divisione hanno precedenza su + e -: b * c = ${b * c}, d / e = ${Math.trunc(d / e)} (divisione intera), quindi ${a} + ${b * c} - ${Math.trunc(d / e)} = ${res}.`,
        };
      },
    },
    {
      id: "param_cap04_inc_pre_post",
      chapterId: "cap-04",
      sectionId: "cap-04-2",
      title: "Pre-incremento vs Post-incremento",
      topic: "Operatori ++ e --",
      keywords: "preincremento postincremento espressione",
      difficulty: "medium",
      generate() {
        const a0 = randInt(2, 8);
        const b0 = randInt(2, 8);
        const preFirst = randInt(0, 1) === 1;
        let x, a1 = a0, b1 = b0;
        let expr;
        if (preFirst) {
          a1 = a0 + 1;
          x = a1 + b0;
          b1 = b0 + 1;
          expr = "++a + b++";
        } else {
          x = a0 + (b0 + 1);
          a1 = a0 + 1;
          b1 = b0 + 1;
          expr = "a++ + ++b";
        }
        const ans = `x=${x}, a=${a1}, b=${b1}`;
        const w1 = `x=${a0 + b0}, a=${a1}, b=${b1}`;
        const w2 = `x=${a0 + 1 + b0 + 1}, a=${a1}, b=${b1}`;
        const w3 = `x=${x}, a=${a0}, b=${b0}`;
        const code = `int a = ${a0}, b = ${b0};\nint x = ${expr};\nprintf("x=%d, a=%d, b=%d", x, a, b);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa questo programma? (Nota: a e b sono variabili distinte, nessun UB)",
          code,
          options: makeOptions(ans, [w1, w2, w3, `x=${x + 1}, a=${a1}, b=${b1}`], (k) => `x=${x + k + 2}, a=${a1}, b=${b1}`),
          correct: 0,
          explanation: preFirst
            ? `++a incrementa prima 'a' a ${a1} e restituisce ${a1}; b++ restituisce il vecchio 'b' (${b0}) e poi lo incrementa a ${b1}. Quindi x = ${a1} + ${b0} = ${x}.`
            : `a++ restituisce il vecchio 'a' (${a0}) e poi lo porta a ${a1}; ++b porta prima 'b' a ${b1} e restituisce ${b1}. Quindi x = ${a0} + ${b1} = ${x}.`,
        };
      },
    },
    {
      id: "param_cap04_unsigned_wrap",
      chapterId: "cap-04",
      sectionId: "cap-04-5",
      title: "Wrap-around su unsigned char (8 bit)",
      topic: "Overflow su interi senza segno",
      keywords: "unsigned char overflow wraparound modulo 256",
      difficulty: "medium",
      generate() {
        const start = randInt(240, 254);
        const add = randInt(10, 30);
        const res = (start + add) & 0xff;
        const code = `unsigned char c = ${start};\nc = (unsigned char)(c + ${add});\nprintf("%u", c);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Assumendo char a 8 bit (0..255), cosa stampa il frammento?",
          code,
          options: makeOptions(res, [start + add, 255, res - 256, 0], (k) => (res + k) % 256),
          correct: 0,
          explanation: `Su tipi unsigned il C11 garantisce aritmetica modulo 2^8 = 256: (${start} + ${add}) % 256 = ${start + add} % 256 = ${res}.`,
        };
      },
    },
    {
      id: "param_cap04_short_circuit",
      chapterId: "cap-04",
      sectionId: "cap-04-3",
      title: "Valutazione in cortocircuito (short-circuit)",
      topic: "Operatori logici && e ||",
      keywords: "short-circuit evaluation side effect",
      difficulty: "hard",
      generate() {
        const a = randInt(1, 5);
        const b0 = randInt(3, 9);
        const isAnd = randInt(0, 1) === 1;
        const leftTrue = randInt(0, 1) === 1;
        let condLeft, evaluatedRight, r;
        if (isAnd) {
          condLeft = leftTrue ? `a == ${a}` : `a == ${a + 1}`;
          evaluatedRight = leftTrue;
          r = evaluatedRight ? 1 : 0;
        } else {
          condLeft = leftTrue ? `a == ${a}` : `a == ${a + 1}`;
          evaluatedRight = !leftTrue;
          r = 1;
        }
        const b1 = evaluatedRight ? b0 + 1 : b0;
        const op = isAnd ? "&&" : "||";
        const code = `int a = ${a}, b = ${b0};\nint r = (${condLeft}) ${op} (++b > 0);\nprintf("r=%d b=%d", r, b);`;
        const ans = `r=${r} b=${b1}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il codice sfruttando le regole di cortocircuito di && / ||?",
          code,
          options: makeOptions(ans, [
            `r=${r} b=${evaluatedRight ? b0 : b0 + 1}`,
            `r=${r === 1 ? 0 : 1} b=${b0 + 1}`,
            `r=${r === 1 ? 0 : 1} b=${b0}`,
          ], (k) => `r=${r} b=${b1 + k + 1}`),
          correct: 0,
          explanation: evaluatedRight
            ? `La parte sinistra (${condLeft}) ${isAnd ? "è vera" : "è falsa"}, quindi il risultato di ${op} dipende anche dalla parte destra: ++b VIENE eseguito portando b a ${b1}.`
            : `La parte sinistra (${condLeft}) ${isAnd ? "è falsa, quindi && sa già che il risultato è 0" : "è vera, quindi || sa già che il risultato è 1"} e per short-circuit NON esegue ++b (b resta ${b0}).`,
        };
      },
    },
    {
      id: "param_cap04_ternary",
      chapterId: "cap-04",
      sectionId: "cap-04-3",
      title: "Espressione con operatore ternario ?:",
      topic: "Operatore condizionale ternario",
      keywords: "ternario condizione valore",
      difficulty: "easy",
      generate() {
        const a = randInt(2, 12);
        const b = randInt(2, 12);
        const c = randInt(2, 6);
        const d = randInt(2, 5);
        const res = a >= b ? (c + d) : (c * d);
        const alt = a >= b ? (c * d) : (c + d);
        const code = `int a = ${a}, b = ${b}, c = ${c}, d = ${d};\nint k = (a >= b) ? (c + d) : (c * d);\nprintf("%d", k);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore stampa il codice?",
          code,
          options: makeOptions(res, [alt, a >= b ? 1 : 0, c + d + a], (x) => res + x + 2),
          correct: 0,
          explanation: `Poiché a (${a}) >= b (${b}) è ${a >= b ? "vero" : "falso"}, l'operatore ?: valuta il ramo ${a >= b ? `vero (c + d = ${c + d})` : `falso (c * d = ${c * d})`}.`,
        };
      },
    },
    {
      id: "param_cap04_compound_prec",
      chapterId: "cap-04",
      sectionId: "cap-04-2",
      title: "Assegnamento composto *= con espressione",
      topic: "Operatori di assegnamento composto",
      keywords: "assegnamento composto precedenza *=",
      difficulty: "medium",
      generate() {
        const x = randInt(2, 6);
        const y = randInt(2, 5);
        const z = randInt(1, 5);
        const ans = x * (y + z);
        const wrong = x * y + z;
        const code = `int x = ${x}, y = ${y}, z = ${z};\nx *= y + z;\nprintf("%d", x);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore assume x dopo l'istruzione x *= y + z;?",
          code,
          options: makeOptions(ans, [wrong, (x + y) * z, x + y + z], (k) => ans + k + 2),
          correct: 0,
          explanation: `x *= y + z equivale a x = x * (y + z) (NON x * y + z!): prima calcola y + z = ${y + z}, poi ${x} * ${y + z} = ${ans}.`,
        };
      },
    },

    // ==================== CAP. 5 ====================
    {
      id: "param_cap05_for_count",
      chapterId: "cap-05",
      sectionId: "cap-05-3",
      title: "Conteggio iterazioni e somma di un for",
      topic: "Ciclo for con passo variabile",
      keywords: "for contatore passo <= somma",
      difficulty: "medium",
      generate() {
        const start = randInt(1, 4);
        const step = randInt(2, 4);
        const nSteps = randInt(3, 5);
        const useLe = randInt(0, 1) === 1;
        const end = useLe ? start + step * (nSteps - 1) : start + step * nSteps;
        let sum = 0;
        let cnt = 0;
        for (let i = start; useLe ? i <= end : i < end; i += step) {
          sum += i;
          cnt++;
        }
        const cond = useLe ? "<=" : "<";
        const code = `int s = 0, c = 0;\nfor (int i = ${start}; i ${cond} ${end}; i += ${step}) {\n    s += i;\n    c++;\n}\nprintf("c=%d s=%d", c, s);`;
        const ans = `c=${cnt} s=${sum}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa questo ciclo for?",
          code,
          options: makeOptions(ans, [
            `c=${cnt + 1} s=${sum + end}`,
            `c=${cnt - 1} s=${sum - start}`,
            `c=${cnt} s=${sum + step}`,
          ], (k) => `c=${cnt} s=${sum + k + 3}`),
          correct: 0,
          explanation: `i parte da ${start} e avanza di ${step} finché i ${cond} ${end}: esegue ${cnt} iterazioni con somma totale ${sum}.`,
        };
      },
    },
    {
      id: "param_cap05_while_accum",
      chapterId: "cap-05",
      sectionId: "cap-05-3",
      title: "Traccia ciclo while",
      topic: "Ciclo while e accumulatore",
      keywords: "while accumulatore trace",
      difficulty: "easy",
      generate() {
        const a0 = randInt(1, 3);
        const lim = randInt(10, 20);
        let cur = a0, tot = 0;
        while (cur < lim) {
          tot += cur;
          cur += 3;
        }
        const c2 = `int cur = ${a0}, tot = 0;\nwhile (cur < ${lim}) {\n    tot += cur;\n    cur += 3;\n}\nprintf("%d %d", cur, tot);`;
        const ans = `${cur} ${tot}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale output produce il ciclo while?",
          code: c2,
          options: makeOptions(ans, [
            `${cur - 3} ${tot}`,
            `${cur} ${tot + cur}`,
            `${cur} ${tot - a0}`,
          ], (k) => `${cur} ${tot + k + 2}`),
          correct: 0,
          explanation: `cur parte da ${a0} e cresce di 3 ad ogni passo finché cur < ${lim}: si ferma quando cur raggiunge ${cur}, accumulando tot = ${tot}.`,
        };
      },
    },
    {
      id: "param_cap05_dowhile_false",
      chapterId: "cap-05",
      sectionId: "cap-05-3",
      title: "Comportamento post-condizionato do-while",
      topic: "Ciclo do-while",
      keywords: "do-while condizione falsa prima iterazione",
      difficulty: "easy",
      generate() {
        const x0 = randInt(20, 60);
        const inc = randInt(2, 9);
        const lim = randInt(5, 15);
        const x1 = x0 + inc;
        const code = `int x = ${x0};\ndo {\n    printf("%d ", x);\n    x += ${inc};\n} while (x < ${lim});\nprintf("-> %d", x);`;
        const ans = `${x0} -> ${x1}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale output produce il ciclo do-while anche se la condizione è subito falsa?",
          code,
          options: makeOptions(ans, [
            `-> ${x0}`,
            `${x0} -> ${x0}`,
            `${x1} -> ${x1}`,
          ], (k) => `${x0} -> ${x1 + k}`),
          correct: 0,
          explanation: `Il do-while esegue sempre almeno una volta il corpo prima di controllare (x < ${lim}): stampa ${x0}, aggiorna x a ${x1}, poi fallisce il test (${x1} < ${lim}) ed esce stampando -> ${x1}.`,
        };
      },
    },
    {
      id: "param_cap05_switch_fallthrough",
      chapterId: "cap-05",
      sectionId: "cap-05-3",
      title: "switch con assenza di break (fall-through)",
      topic: "switch fall-through",
      keywords: "switch case break fall-through",
      difficulty: "medium",
      generate() {
        const startCase = randInt(1, 2);
        const a = randInt(2, 5);
        const b = randInt(3, 7);
        const c = randInt(4, 9);
        // case 1 adds a (no break), case 2 adds b (no break), case 3 adds c (break), default adds 100
        let res = 0;
        if (startCase === 1) res = a + b + c;
        else res = b + c;
        const code = `int k = ${startCase}, res = 0;\nswitch (k) {\n    case 1: res += ${a};\n    case 2: res += ${b};\n    case 3: res += ${c}; break;\n    default: res += 100;\n}\nprintf("%d", res);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa viene stampato a causa dell'assenza di break nei primi case?",
          code,
          options: makeOptions(res, [
            startCase === 1 ? a : b,
            startCase === 1 ? a + b + c + 100 : b + c + 100,
            c,
          ], (k) => res + k + 1),
          correct: 0,
          explanation: `Partendo da case ${startCase}, poiché mancano 'break;' prima di case 3, il flusso cade nei case successivi (fall-through) fermandosi solo al break di case 3: totale = ${res}.`,
        };
      },
    },
    {
      id: "param_cap05_for_continue_break",
      chapterId: "cap-05",
      sectionId: "cap-05-4",
      title: "for con continue e break combinati",
      topic: "continue e break nei cicli",
      keywords: "for continue break controllo flusso",
      difficulty: "medium",
      generate() {
        const skip = randInt(2, 3);
        const stop = randInt(5, 7);
        let sum = 0;
        for (let i = 1; i <= 10; i++) {
          if (i === skip) continue;
          if (i === stop) break;
          sum += i;
        }
        const noCont = sum + skip;
        const noBreak = (() => {
          let s = 0;
          for (let i = 1; i <= 10; i++) if (i !== skip) s += i;
          return s;
        })();
        const code = `int sum = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i == ${skip}) continue;\n    if (i == ${stop}) break;\n    sum += i;\n}\nprintf("%d", sum);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore finale di sum viene stampato?",
          code,
          options: makeOptions(sum, [noCont, noBreak, sum + stop], (k) => sum + k + 1),
          correct: 0,
          explanation: `Il ciclo somma i numeri da 1 a ${stop - 1} saltando il valore ${skip} (continue) e fermandosi appena incontra ${stop} (break): risultato = ${sum}.`,
        };
      },
    },

    // ==================== CAP. 6 ====================
    {
      id: "param_cap06_pass_by_val_shadow",
      chapterId: "cap-06",
      sectionId: "cap-06-2",
      title: "Passaggio per valore e shadowing",
      topic: "Passaggio per valore e scope",
      keywords: "funzioni passaggio per valore scope shadowing",
      difficulty: "medium",
      generate() {
        const g = randInt(1, 5);
        const loc = randInt(10, 20);
        const add = randInt(3, 8);
        const code = `int x = ${g};\nvoid f(int x) { x += ${add}; }\nint main(void) {\n    int x = ${loc};\n    f(x);\n    printf("%d", x);\n    return 0;\n}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il programma (considerando <stdio.h> incluso)?",
          code,
          options: makeOptions(loc, [loc + add, g, g + add], (k) => loc + k + 1),
          correct: 0,
          explanation: `Nel main la x locale (${loc}) oscura la globale (${g}); f(x) riceve una copia per valore e incrementa solo il proprio parametro locale, lasciando invariata x nel main (${loc}).`,
        };
      },
    },
    {
      id: "param_cap06_static_counter",
      chapterId: "cap-06",
      sectionId: "cap-06-2",
      title: "Variabile locale static su più chiamate",
      topic: "Durata di memorizzazione static",
      keywords: "static variabile locale persistenza",
      difficulty: "medium",
      generate() {
        const init = randInt(1, 5);
        const inc = randInt(2, 6);
        const v1 = init + inc;
        const v2 = v1 + inc;
        const v3 = v2 + inc;
        const ans = `${v1} ${v2} ${v3}`;
        const code = `int step(void) {\n    static int s = ${init};\n    s += ${inc};\n    return s;\n}\n// Nel main:\nint a = step();\nint b = step();\nint c = step();\nprintf("%d %d %d", a, b, c);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale sequenza di tre numeri viene stampata?",
          code,
          options: makeOptions(ans, [
            `${v1} ${v1} ${v1}`,
            `${init} ${v1} ${v2}`,
            `0 ${inc} ${2 * inc}`,
          ], (k) => `${v1} ${v2} ${v3 + k}`),
          correct: 0,
          explanation: `s è static: viene inizializzata a ${init} una sola volta e conserva il proprio valore tra chiamate successive. Le tre chiamate sequenziali restituiscono: a = ${v1}, b = ${v2}, c = ${v3}.`,
        };
      },
    },
    {
      id: "param_cap06_recursion_trace",
      chapterId: "cap-06",
      sectionId: "cap-06-4",
      title: "Traccia di funzione ricorsiva",
      topic: "Ricorsione",
      keywords: "ricorsione caso base traccia stack",
      difficulty: "medium",
      generate() {
        const n = randInt(3, 5);
        const base = randInt(1, 3);
        const mul = randInt(2, 3);
        function rec(k) {
          if (k <= 1) return base;
          return k + mul * rec(k - 1);
        }
        const ans = rec(n);
        const code = `int f(int n) {\n    if (n <= 1) return ${base};\n    return n + ${mul} * f(n - 1);\n}\nprintf("%d", f(${n}));`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Quale valore restituisce f(${n})?`,
          code,
          options: makeOptions(ans, [rec(n - 1), ans + n, base * n], (k) => ans + k + 2),
          correct: 0,
          explanation: `Svolgendo dal caso base f(1) = ${base}: ${Array.from({ length: n - 1 }, (_, i) => i + 2).map((k) => `f(${k}) = ${k} + ${mul}*${rec(k - 1)} = ${rec(k)}`).join(", ")}.`,
        };
      },
    },

    // ==================== CAP. 7 ====================
    {
      id: "param_cap07_partial_init",
      chapterId: "cap-07",
      sectionId: "cap-07-1",
      title: "Inizializzazione parziale di un array",
      topic: "Dichiarazione e inizializzazione array",
      keywords: "array inizializzazione parziale zero",
      difficulty: "easy",
      generate() {
        const x0 = randInt(4, 15);
        const x1 = randInt(2, 9);
        const idx = randInt(2, 4);
        const ans = x1 + 0; // a[1] + a[idx] where a[idx] == 0
        const code = `int a[5] = {${x0}, ${x1}};\nprintf("%d", a[1] + a[${idx}]);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa questo frammento C11?",
          code,
          options: makeOptions(ans, [x0 + x1, x0, "Valore indeterminato (spazzatura)"], (k) => ans + k + 1),
          correct: 0,
          explanation: `Nell'inizializzazione parziale int a[5] = {${x0}, ${x1}}; gli elementi a[2], a[3], a[4] vengono posti automaticamente a 0. Quindi a[1] + a[${idx}] = ${x1} + 0 = ${ans}.`,
        };
      },
    },
    {
      id: "param_cap07_sizeof_decay",
      chapterId: "cap-07",
      sectionId: "cap-07-1",
      title: "sizeof nel main vs dentro una funzione (Array Decay)",
      topic: "Array decay e sizeof",
      keywords: "sizeof array decay funzione 64 bit",
      difficulty: "hard",
      generate() {
        const len = pick([6, 8, 10, 12]);
        const bytesArr = len * 4;
        const code = `void info(int v[]) {\n    printf("%zu ", sizeof(v));\n}\nint main(void) {\n    int a[${len}] = {0};\n    info(a);\n    printf("%zu", sizeof(a));\n    return 0;\n}`;
        const ans = `8 ${bytesArr}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Su architettura a 64 bit (sizeof(int)=4, sizeof(int*)=8), cosa stampa il programma?",
          code,
          options: makeOptions(ans, [`${bytesArr} ${bytesArr}`, `4 ${bytesArr}`, `8 8`], (k) => `${8 + k} ${bytesArr}`),
          correct: 0,
          explanation: `Dentro info(int v[]), v è soggetto ad array decay ed equivale a int *v: sizeof(v) vale sizeof(int*) = 8 byte. Nel main, invece, sizeof(a) misura l'intero array: ${len} × 4 = ${bytesArr} byte.`,
        };
      },
    },
    {
      id: "param_cap07_matrix_2d",
      chapterId: "cap-07",
      sectionId: "cap-07-4",
      title: "Inizializzazione per righe di matrice 2D",
      topic: "Array multidimensionali",
      keywords: "matrice 2D inizializzazione parziale",
      difficulty: "medium",
      generate() {
        const v00 = randInt(1, 5);
        const v10 = randInt(6, 9);
        const v11 = randInt(2, 8);
        const pickZero = randInt(0, 1) === 1;
        const r = pickZero ? 0 : 1;
        const col = pickZero ? randInt(1, 2) : 0;
        const ans = pickZero ? 0 : v10;
        const code = `int m[2][3] = { {${v00}}, {${v10}, ${v11}} };\nprintf("%d", m[${r}][${col}]);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Qual è il valore di m[${r}][${col}] stampato?`,
          code,
          options: makeOptions(ans, [v00, v11, pickZero ? v10 : 0, "Errore di compilazione"], (k) => ans + k + 10),
          correct: 0,
          explanation: `La riga 0 ha {${v00}, 0, 0}; la riga 1 ha {${v10}, ${v11}, 0}. Pertanto m[${r}][${col}] vale ${ans}.`,
        };
      },
    },
    {
      id: "param_cap07_binsearch_steps",
      chapterId: "cap-07",
      sectionId: "cap-07-2",
      title: "Passi della ricerca binaria su array ordinato",
      topic: "Ricerca binaria",
      keywords: "ricerca binaria dicotomica middle confronti",
      difficulty: "medium",
      generate() {
        const n = pick([7, 15, 31, 63]);
        const maxCmps = Math.floor(Math.log2(n)) + 1;
        const code = `// Array ordinato di ${n} elementi (indici 0 .. ${n - 1})\nint idx = binarySearch(arr, ${n}, chiave_assente);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Quanti accessi/iterazioni di dimezzamento al massimo esegue la ricerca binaria standard su ${n} elementi prima di concludere che la chiave è assente?`,
          code,
          options: makeOptions(maxCmps, [n, maxCmps - 1, maxCmps + 2, Math.floor(n / 2)], (k) => maxCmps + k + 3),
          correct: 0,
          explanation: `Ad ogni iterazione l'intervallo si dimezza (da ${n} -> ${(n - 1) / 2} -> ... -> 0): al massimo ⌊log₂(${n})⌋ + 1 = ${maxCmps} passi!`,
        };
      },
    },

    // ==================== CAP. 8 ====================
    {
      id: "param_cap08_ptr_index",
      chapterId: "cap-08",
      sectionId: "cap-08-2",
      title: "Aritmetica dei puntatori *(p + k)",
      topic: "Aritmetica dei puntatori",
      keywords: "puntatori aritmetica offset array",
      difficulty: "easy",
      generate() {
        const base = randInt(1, 5) * 10;
        const a = [base, base + 5, base + 12, base + 19, base + 27, base + 33];
        const k = randInt(1, 2);
        const m = randInt(1, 3);
        const ans = a[k + m];
        const code = `int a[6] = {${a.join(", ")}};\nint *p = &a[${k}];\nprintf("%d", *(p + ${m}));`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore viene stampato?",
          code,
          options: makeOptions(ans, [a[k] + m, a[m], a[k + m - 1]], (x) => ans + x + 1),
          correct: 0,
          explanation: `p punta ad a[${k}]; p + ${m} punta ${m} posizioni oltre, cioè ad a[${k + m}] = ${ans} (non somma ${m} al valore a[${k}]!).`,
        };
      },
    },
    {
      id: "param_cap08_ptr_byte_offset",
      chapterId: "cap-08",
      sectionId: "cap-08-2",
      title: "Scostamento in byte dell'aritmetica dei puntatori",
      topic: "Aritmetica dei puntatori e byte",
      keywords: "puntatori byte sizeof indirizzo",
      difficulty: "medium",
      generate() {
        const useDouble = randInt(0, 1) === 1;
        const type = useDouble ? "double" : "int";
        const sz = useDouble ? 8 : 4;
        const k = randInt(2, 6);
        const ans = k * sz;
        const code = `${type} v[10] = {0};\n${type} *p = v;\nptrdiff_t bytes = (char *)(p + ${k}) - (char *)p;\nprintf("%td", bytes);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Su una piattaforma dove sizeof(${type}) == ${sz} byte, quale valore stampa il programma?`,
          code,
          options: makeOptions(ans, [k, k * (sz === 8 ? 4 : 8), ans + sz], (x) => ans + x + 1),
          correct: 0,
          explanation: `p + ${k} avanza di ${k} elementi di tipo ${type}, cioè ${k} × ${sz} = ${ans} byte. Convertendo in char * (1 byte), la differenza restituisce esattamente ${ans} byte.`,
        };
      },
    },
    {
      id: "param_cap08_ptr_diff",
      chapterId: "cap-08",
      sectionId: "cap-08-2",
      title: "Differenza tra due puntatori q - p",
      topic: "Differenza tra puntatori",
      keywords: "ptrdiff_t differenza puntatori elementi byte",
      difficulty: "hard",
      generate() {
        const i1 = randInt(1, 3);
        const i2 = i1 + randInt(2, 5);
        const elems = i2 - i1;
        const bytes = elems * 4;
        const code = `int a[10] = {0};\nint *p = &a[${i1}];\nint *q = &a[${i2}];\nprintf("%td", q - p);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Con sizeof(int) == 4 byte, cosa stampa 'q - p'?",
          code,
          options: makeOptions(elems, [bytes, elems + 1, i2], (k) => elems + k + 3),
          correct: 0,
          explanation: `La differenza tra due puntatori allo stesso array restituisce sempre il numero di ELEMENTI di distanza (qui ${i2} - ${i1} = ${elems}), NON i byte (${bytes})!`,
        };
      },
    },
    {
      id: "param_cap08_star_inc",
      chapterId: "cap-08",
      sectionId: "cap-08-2",
      title: "Espressione *p++ vs (*p)++",
      topic: "Precedenza puntatori e ++",
      keywords: "*p++ (*p)++ precedenza dereferenziazione",
      difficulty: "hard",
      generate() {
        const v0 = randInt(10, 20);
        const v1 = randInt(30, 45);
        const v2 = randInt(50, 70);
        const paren = randInt(0, 1) === 1;
        let outA, outB, expr;
        if (paren) {
          expr = "int x = (*p)++;";
          outA = v0;
          outB = `${v0 + 1} ${v1}`;
        } else {
          expr = "int x = *p++;";
          outA = v0;
          outB = `${v0} ${v1}`;
        }
        const finalPtrVal = paren ? v0 + 1 : v1;
        const ans = `x=${outA}, *p=${finalPtrVal}, a[0]=${paren ? v0 + 1 : v0}`;
        const code = `int a[3] = {${v0}, ${v1}, ${v2}};\nint *p = a;\n${expr}\nprintf("x=%d, *p=%d, a[0]=%d", x, *p, a[0]);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il programma?",
          code,
          options: makeOptions(ans, [
            `x=${outA}, *p=${paren ? v1 : v0 + 1}, a[0]=${paren ? v0 : v0 + 1}`,
            `x=${v1}, *p=${v1}, a[0]=${v0}`,
            `x=${v0 + 1}, *p=${v0 + 1}, a[0]=${v0 + 1}`,
          ], (k) => `x=${outA + k}, *p=${finalPtrVal}, a[0]=${v0}`),
          correct: 0,
          explanation: paren
            ? `(*p)++ dereferenzia prima p (= a[0] = ${v0}), assegna ${v0} a x, e incrementa a[0] a ${v0 + 1} lasciando p fermo su a[0] (*p == ${v0 + 1}).`
            : `*p++ raggruppa come *(p++): restituisce *p (= ${v0}) a x e sposta il puntatore p su a[1] (*p == ${v1}), lasciando a[0] intatto a ${v0}.`,
        };
      },
    },
    {
      id: "param_cap08_alias_swap",
      chapterId: "cap-08",
      sectionId: "cap-08-1",
      title: "Modifica indiretta con alias di puntatori",
      topic: "Dereferenziazione e alias",
      keywords: "puntatori dereferenziazione alias",
      difficulty: "medium",
      generate() {
        const a0 = randInt(3, 9);
        const b0 = randInt(4, 11);
        const k = randInt(2, 5);
        const a1 = b0 + k;
        const b1 = a1 * 2;
        const ans = `${a1} ${b1}`;
        const code = `int a = ${a0}, b = ${b0};\nint *p = &a, *q = &b;\n*p = *q + ${k};\np = q;\n*p = a * 2;\nprintf("%d %d", a, b);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale coppia di valori viene stampata per a e b?",
          code,
          options: makeOptions(ans, [
            `${b1} ${b0}`,
            `${a0} ${b0}`,
            `${a1} ${(a0 + k) * 2}`,
          ], (m) => `${a1 + m} ${b1}`),
          correct: 0,
          explanation: `Prima *p = *q + ${k} imposta a = ${b0} + ${k} = ${a1}. Poi p = q fa puntare p a b, quindi *p = a * 2 modifica b in ${a1} * 2 = ${b1}.`,
        };
      },
    },

    // ==================== CAP. 9 ====================
    {
      id: "param_cap09_alloc_bytes",
      chapterId: "cap-09",
      sectionId: "cap-09-2",
      title: "Calcolo byte e valore iniziale di malloc vs calloc",
      topic: "malloc vs calloc",
      keywords: "malloc calloc sizeof byte inizializzazione",
      difficulty: "easy",
      generate() {
        const useCalloc = randInt(0, 1) === 1;
        const useDouble = randInt(0, 1) === 1;
        const n = randInt(5, 16);
        const type = useDouble ? "double" : "int";
        const sz = useDouble ? 8 : 4;
        const bytes = n * sz;
        const call = useCalloc ? `calloc(${n}, sizeof(${type}))` : `malloc(${n} * sizeof(${type}))`;
        const ans = useCalloc
          ? `${bytes} byte su Heap, tutti inizializzati a 0`
          : `${bytes} byte su Heap, contenuto non inizializzato (indeterminato)`;
        const code = `${type} *p = ${call};`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Su architettura 64 bit (sizeof(int)=4, sizeof(double)=8), se l'allocazione riesce cosa produce l'istruzione?`,
          code,
          options: makeOptions(ans, [
            useCalloc
              ? `${bytes} byte su Heap, contenuto non inizializzato (indeterminato)`
              : `${bytes} byte su Heap, tutti inizializzati a 0`,
            `${bytes} byte nello Stack, tutti inizializzati a 0`,
            `${n} byte su Heap`,
          ], (k) => `${bytes + k * 4} byte su Heap`),
          correct: 0,
          explanation: `${n} elementi × ${sz} byte = ${bytes} byte sullo Heap. ${useCalloc ? "calloc azzera tutti i bit a 0." : "malloc NON inizializza la memoria."}`,
        };
      },
    },
    {
      id: "param_cap09_realloc_state",
      chapterId: "cap-09",
      sectionId: "cap-09-2",
      title: "Ridimensionamento con realloc",
      topic: "realloc e preservazione dati",
      keywords: "realloc memoria dinamica vecchi elementi",
      difficulty: "medium",
      generate() {
        const n1 = randInt(3, 4);
        const n2 = n1 + randInt(2, 4);
        const v0 = randInt(10, 25);
        const vLast = randInt(30, 50);
        const ans = `p[${n1 - 1}] vale ${vLast}; p[${n1}] ha valore indeterminato`;
        const code = `int *p = calloc(${n1}, sizeof *p);\np[0] = ${v0}; p[${n1 - 1}] = ${vLast};\nint *tmp = realloc(p, ${n2} * sizeof *p);\nif (tmp != NULL) p = tmp;`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Supponendo che calloc e realloc riescano, cosa contengono p[${n1 - 1}] e p[${n1}]?`,
          code,
          options: makeOptions(ans, [
            `p[${n1 - 1}] vale ${vLast}; p[${n1}] vale sicuramente 0`,
            `Entrambi p[${n1 - 1}] e p[${n1}] sono indeterminati`,
            `p[${n1 - 1}] viene azzerato a 0; p[${n1}] vale ${vLast}`,
            `p viene sempre liberato lasciando un dangling pointer`,
          ], (k) => `Opzione ${k}`),
          correct: 0,
          explanation: `realloc preserva i primi ${n1} elementi già presenti (quindi p[${n1 - 1}] resta ${vLast}), ma i nuovi elementi aggiunti da ${n1} a ${n2 - 1} NON vengono azzerati da realloc (valore indeterminato).`,
        };
      },
    },
    {
      id: "param_cap09_dyn_2d_bytes",
      chapterId: "cap-09",
      sectionId: "cap-09-2",
      title: "Spazio Heap per matrice int ** vs blocco 1D",
      topic: "Matrici dinamiche",
      keywords: "matrice dinamica int ** sizeof Heap",
      difficulty: "hard",
      generate() {
        const r = randInt(3, 6);
        const c = randInt(4, 8);
        const bytes2D = r * 8 + r * c * 4;
        const bytes1D = r * c * 4;
        const code = `int **m = malloc(${r} * sizeof(int *));\nfor (int i = 0; i < ${r}; i++) {\n    m[i] = malloc(${c} * sizeof(int));\n}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Su architettura 64 bit (sizeof(int)=4, sizeof(int*)=8), quanti byte totali richiede l'utente alle malloc per questa matrice ${r}×${c} (esclusi metadati interni dell'allocatore)?`,
          code,
          options: makeOptions(`${bytes2D} byte (${r}×8 + ${r}×${c}×4)`, [
            `${bytes1D} byte (${r}×${c}×4)`,
            `${r * 4 + r * c * 4} byte`,
            `${bytes2D + 8} byte`,
          ], (k) => `${bytes2D + k * 4} byte`),
          correct: 0,
          explanation: `L'array esterno alloca ${r} puntatori da 8 byte (${r * 8} B); ciascuna delle ${r} righe alloca ${c} int da 4 byte (${r * c * 4} B): totale ${bytes2D} B (contro ${bytes1D} B con un singolo blocco 1D contiguo).`,
        };
      },
    },

    // ==================== CAP. 10 ====================
    {
      id: "param_cap10_strlen_sizeof",
      chapterId: "cap-10",
      sectionId: "cap-10-1",
      title: "strlen(s) vs sizeof(s) su buffer di caratteri",
      topic: "Lunghezza logica vs capacità fisica",
      keywords: "strlen sizeof stringa terminatore",
      difficulty: "easy",
      generate() {
        const word = pick(["ciao", "informatica", "esame", "codice", "array", "puntatore"]);
        const cap = word.length + randInt(4, 10);
        const len = word.length;
        const ans = `${len} ${cap}`;
        const code = `char s[${cap}] = "${word}";\nprintf("%zu %zu", strlen(s), sizeof(s));`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il codice (con <stdio.h> e <string.h> inclusi)?",
          code,
          options: makeOptions(ans, [
            `${len + 1} ${cap}`,
            `${len} ${len + 1}`,
            `${cap} ${len}`,
          ], (k) => `${len} ${cap + k}`),
          correct: 0,
          explanation: `strlen("${word}") conta i soli caratteri prima di '\\0' (= ${len}), mentre sizeof(s) misura la capacità fisica totale dell'array (= ${cap} byte).`,
        };
      },
    },
    {
      id: "param_cap10_strcmp_sign",
      chapterId: "cap-10",
      sectionId: "cap-10-5",
      title: "Segno restituito da strcmp(s1, s2)",
      topic: "Confronto lessicografico strcmp",
      keywords: "strcmp ASCII confronto stringhe",
      difficulty: "medium",
      generate() {
        const pairs = [
          ["Alfa", "alfa", "< 0 (negativo)", "Le lettere maiuscole ('A'=65) precedono le minuscole ('a'=97) in ASCII."],
          ["cane", "casa", "< 0 (negativo)", "Al terzo carattere 'n' (110) precede 's' (115) in ASCII."],
          ["roma", "milano", "> 0 (positivo)", "Al primo carattere 'r' (114) segue 'm' (109) in ASCII."],
          ["dati", "dati", "== 0 (zero)", "Le due stringhe sono identiche carattere per carattere."],
          ["ab", "abc", "< 0 (negativo)", "Al terzo carattere '\\0' (0) precede 'c' (99)."],
        ];
        const [s1, s2, ans, reason] = pick(pairs);
        const code = `int r = strcmp("${s1}", "${s2}");`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `In base ai codici ASCII, che valore assume r?`,
          code,
          options: makeOptions(ans, ["< 0 (negativo)", "> 0 (positivo)", "== 0 (zero)", "Errore di runtime"], (k) => `Opzione ${k}`),
          correct: 0,
          explanation: reason,
        };
      },
    },
    {
      id: "param_cap10_char_ascii",
      chapterId: "cap-10",
      sectionId: "cap-10-3",
      title: "Aritmetica sui caratteri ASCII",
      topic: "Caratteri ASCII e conversioni",
      keywords: "ASCII char aritmetica conversione",
      difficulty: "easy",
      generate() {
        const offset = randInt(1, 7);
        const isDigit = randInt(0, 1) === 1;
        let code, ans, exp;
        if (isDigit) {
          const ch = String(offset);
          const val = offset + 2;
          code = `char c = '${ch}';\nint x = (c - '0') + 2;\nprintf("%d", x);`;
          ans = String(val);
          exp = `In ASCII '${ch}' - '0' vale esattamente ${offset}; aggiungendo 2 si ottiene ${val} (non '0' + ...).`;
        } else {
          const baseCode = 65; // 'A'
          const ch = String.fromCharCode(baseCode + offset);
          const lower = String.fromCharCode(97 + offset);
          code = `char c = '${ch}';\nchar out = (char)(c - 'A' + 'a');\nprintf("%c", out);`;
          ans = lower;
          exp = `c - 'A' calcola la posizione nell'alfabeto (${offset}); sommando 'a' si converte nella corrispondente minuscola '${lower}'.`;
        }
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa il programma?",
          code,
          options: makeOptions(ans, isDigit ? [48 + offset + 2, offset, offset - 2] : [String.fromCharCode(65 + offset), String.fromCharCode(97 + offset + 1), String(97 + offset)], (k) => isDigit ? String(Number(ans) + k + 3) : String.fromCharCode(97 + ((offset + k + 2) % 26))),
          correct: 0,
          explanation: exp,
        };
      },
    },
    {
      id: "param_cap10_strncat_len",
      chapterId: "cap-10",
      sectionId: "cap-10-5",
      title: "Concatenazione limitata strncat e strlen",
      topic: "Funzioni <string.h>",
      keywords: "strncat strlen terminatore",
      difficulty: "medium",
      generate() {
        const prefix = pick(["ab", "pro", "C11"]);
        const src = pick(["123456", "xyzuv", "hello"]);
        const n = randInt(2, 4);
        const resultStr = prefix + src.slice(0, n);
        const ans = `${resultStr} (${resultStr.length})`;
        const code = `char dst[20] = "${prefix}";\nstrncat(dst, "${src}", ${n});\nprintf("%s (%zu)", dst, strlen(dst));`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa viene stampato?",
          code,
          options: makeOptions(ans, [
            `${prefix + src.slice(0, n - 1)} (${prefix.length + n - 1})`,
            `${prefix + src} (${prefix.length + src.length})`,
            `${src.slice(0, n)} (${n})`,
          ], (k) => `${resultStr} (${resultStr.length + k})`),
          correct: 0,
          explanation: `strncat accoda al massimo ${n} caratteri da "${src}" (= "${src.slice(0, n)}") a "${prefix}" e aggiunge sempre '\\0': il risultato è "${resultStr}" di lunghezza ${resultStr.length}.`,
        };
      },
    },

    // ==================== CAP. 11 ====================
    {
      id: "param_cap11_struct_padding",
      chapterId: "cap-11",
      sectionId: "cap-11-1",
      title: "Calcolo sizeof(struct) con allineamento e padding",
      topic: "Allineamento e padding in struct",
      keywords: "struct sizeof padding allineamento",
      difficulty: "hard",
      generate() {
        const layouts = [
          {
            fields: "char a;\n    int b;\n    char c;",
            size: 12,
            raw: 6,
            exp: "a (offset 0, 1 B) + 3 B padding -> b (offset 4..7, 4 B) -> c (offset 8, 1 B) + 3 B padding finale per allineare a multiplo di 4 = 12 byte.",
          },
          {
            fields: "int b;\n    char a;\n    char c;",
            size: 8,
            raw: 6,
            exp: "b (offset 0..3, 4 B) -> a (offset 4, 1 B) -> c (offset 5, 1 B) + 2 B padding finale per allineare a multiplo di 4 = 8 byte.",
          },
          {
            fields: "char a;\n    double d;\n    int b;",
            size: 24,
            raw: 13,
            exp: "a (0) + 7 B padding -> d (8..15, allineato a 8) -> b (16..19, 4 B) + 4 B padding finale per arrotondare al multiplo di 8 = 24 byte.",
          },
          {
            fields: "double d;\n    int b;\n    char a;",
            size: 16,
            raw: 13,
            exp: "d (0..7) -> b (8..11) -> a (12) + 3 B padding finale per arrotondare al multiplo di 8 = 16 byte.",
          },
        ];
        const lay = pick(layouts);
        const code = `struct S {\n    ${lay.fields}\n};\nprintf("%zu", sizeof(struct S));`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Su x86-64 (char=1 B, int=4 B allineato a 4, double=8 B allineato a 8), qual è il valore di sizeof(struct S)?",
          code,
          options: makeOptions(lay.size, [lay.raw, lay.size - 4, lay.size + 4, lay.raw + 2], (k) => lay.size + k * 4),
          correct: 0,
          explanation: lay.exp,
        };
      },
    },
    {
      id: "param_cap11_union_size",
      chapterId: "cap-11",
      sectionId: "cap-11-1",
      title: "Dimensione di una union",
      topic: "Unioni (union)",
      keywords: "union sizeof memoria condivisa",
      difficulty: "medium",
      generate() {
        const arrLen = pick([5, 6, 9, 10, 12]);
        const withDouble = randInt(0, 1) === 1;
        const maxAlign = withDouble ? 8 : 4;
        const maxMember = Math.max(arrLen, maxAlign);
        const total = Math.ceil(maxMember / maxAlign) * maxAlign;
        const sumAll = arrLen + 4 + (withDouble ? 8 : 0);
        const code = withDouble
          ? `union U {\n    char tag[${arrLen}];\n    int code;\n    double val;\n};`
          : `union U {\n    char tag[${arrLen}];\n    int code;\n};`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Su architettura 64 bit (char=1, int=4, double=8), quanto vale sizeof(union U)?",
          code,
          options: makeOptions(total, [sumAll, maxAlign, 1, arrLen === total ? total + maxAlign : arrLen], (k) => total + k * maxAlign),
          correct: 0,
          explanation: `In una union tutti i membri condividono la stessa area di memoria: la taglia è almeno il massimo dei membri (${maxMember} B) arrotondato al multiplo del massimo allineamento (${maxAlign} B) → ${total} byte.`,
        };
      },
    },
    {
      id: "param_cap11_bitwise_ops",
      chapterId: "cap-11",
      sectionId: "cap-11-2",
      title: "Operazioni bit a bit (&, |, ^)",
      topic: "Operatori bitwise",
      keywords: "bitwise AND OR XOR binario",
      difficulty: "easy",
      generate() {
        const a = randInt(3, 14);
        const b = randInt(3, 14);
        const ops = [
          { sym: "&", fn: (x, y) => x & y, name: "AND bit a bit" },
          { sym: "|", fn: (x, y) => x | y, name: "OR bit a bit" },
          { sym: "^", fn: (x, y) => x ^ y, name: "XOR bit a bit" },
        ];
        const op = pick(ops);
        const ans = op.fn(a, b);
        const binA = a.toString(2).padStart(4, "0");
        const binB = b.toString(2).padStart(4, "0");
        const binAns = ans.toString(2).padStart(4, "0");
        const code = `unsigned int a = ${a}, b = ${b};\nprintf("%u", a ${op.sym} b);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Quale valore stampa l'operatore ${op.name}?`,
          code,
          options: makeOptions(ans, [a & b, a | b, a ^ b, (a && b) ? 1 : 0, a + b], (k) => ans + k + 2),
          correct: 0,
          explanation: `${a} in binario è ${binA} e ${b} è ${binB}. Applicando '${op.sym}' bit per bit si ottiene ${binAns}, che in decimale vale ${ans}.`,
        };
      },
    },
    {
      id: "param_cap11_bit_mask_shift",
      chapterId: "cap-11",
      sectionId: "cap-11-2",
      title: "Set e clear di bit tramite shift e maschere",
      topic: "Maschere di bit",
      keywords: "shift maschera bit set clear",
      difficulty: "medium",
      generate() {
        const bitSet = randInt(2, 4);
        const bitClear = randInt(0, 1);
        const extra = randInt(0, 1) ? (1 << (bitSet === 2 ? 3 : 2)) : 0;
        const x0 = 3 | extra;
        let x = x0;
        x = x | (1 << bitSet);
        x = x & ~(1 << bitClear);
        const code = `unsigned int x = ${x0};\nx |= (1U << ${bitSet});\nx &= ~(1U << ${bitClear});\nprintf("%u", x);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Quale valore decimale stampa il frammento?",
          code,
          options: makeOptions(x, [
            x0 + bitSet - bitClear,
            x0 | (1 << bitSet),
            x0 & ~(1 << bitClear),
            1 << bitSet,
          ], (k) => x + k + 3),
          correct: 0,
          explanation: `Partendo da ${x0} (binario ${x0.toString(2).padStart(5, "0")}), |= (1U << ${bitSet}) accende il bit ${bitSet} (+${1 << bitSet}), poi &= ~(1U << ${bitClear}) spegne il bit ${bitClear}: risultato ${x} (binario ${x.toString(2).padStart(5, "0")}).`,
        };
      },
    },

    // ==================== CAP. 12 ====================
    {
      id: "param_cap12_fseek_offset",
      chapterId: "cap-12",
      sectionId: "cap-12-1",
      title: "Offset in byte per accesso diretto con fseek",
      topic: "Accesso casuale ai file binari",
      keywords: "fseek SEEK_SET ftell record binari",
      difficulty: "medium",
      generate() {
        const recSize = pick([16, 24, 32, 40]);
        const idx = randInt(2, 7);
        const offset = idx * recSize;
        const code = `// sizeof(Record) == ${recSize} byte; record indicizzati da 0\nfseek(fp, (long)${idx} * (long)sizeof(Record), SEEK_SET);\nlong pos = ftell(fp);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Se la fseek riesce su un file abbastanza grande, qual è il valore restituito da ftell(fp)?",
          code,
          options: makeOptions(offset, [idx, (idx - 1) * recSize, (idx + 1) * recSize, recSize], (k) => offset + k * 8),
          correct: 0,
          explanation: `SEEK_SET posiziona il cursore a ${idx} × ${recSize} = ${offset} byte dall'inizio del file; ftell(fp) restituisce proprio la posizione corrente in byte (${offset}).`,
        };
      },
    },
    {
      id: "param_cap12_fwrite_return",
      chapterId: "cap-12",
      sectionId: "cap-12-1",
      title: "Valore di ritorno di fwrite vs byte scritti",
      topic: "Scrittura binaria fwrite",
      keywords: "fwrite return count sizeof byte",
      difficulty: "medium",
      generate() {
        const n = randInt(4, 12);
        const sz = pick([4, 8]);
        const type = sz === 4 ? "int" : "double";
        const bytes = n * sz;
        const code = `${type} v[${n}] = {0};\nsize_t scritti = fwrite(v, sizeof(${type}), ${n}, fp);`;
        const ans = `scritti == ${n} (scrive ${bytes} byte totali)`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Supponendo sizeof(${type}) == ${sz} e nessun errore di scrittura, qual è il valore di 'scritti' e quanti byte vengono scritti sul file?`,
          code,
          options: makeOptions(ans, [
            `scritti == ${bytes} (scrive ${bytes} byte totali)`,
            `scritti == ${sz} (scrive ${n} byte totali)`,
            `scritti == 1 (scrive ${sz} byte totali)`,
          ], (k) => `scritti == ${n + k}`),
          correct: 0,
          explanation: `fwrite(ptr, size, count, fp) restituisce il numero di ELEMENTI (count = ${n}) scritti con successo, NON i byte totali (che sono ${n} × ${sz} = ${bytes}).`,
        };
      },
    },

    // ==================== CAP. 13 ====================
    {
      id: "param_cap13_argc_argv",
      chapterId: "cap-13",
      sectionId: "cap-13-1",
      title: "Valori di argc e argv[] da riga di comando",
      topic: "Argomenti al main (argc, argv)",
      keywords: "argc argv main CLI",
      difficulty: "easy",
      generate() {
        const cmds = [
          ["./ordina", "-r", "dati.txt"],
          ["./somma", "12", "25", "7"],
          ["./filtra", "-n", "10", "log.csv", "out.txt"],
        ];
        const tokens = pick(cmds);
        const argc = tokens.length;
        const idx = randInt(0, argc - 1);
        const ans = `argc = ${argc}, argv[${idx}] = "${tokens[idx]}"`;
        const code = `// Comando lanciato nel terminale:\n// ${tokens.join(" ")}\nint main(int argc, char *argv[])`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: `Quali sono i valori di argc e argv[${idx}]?`,
          code,
          options: makeOptions(ans, [
            `argc = ${argc - 1}, argv[${idx}] = "${tokens[Math.min(argc - 1, idx + 1)]}"`,
            `argc = ${argc - 1}, argv[${idx}] = "${tokens[idx]}"`,
            `argc = ${argc}, argv[${idx}] = "${tokens[(idx + 1) % argc]}"`,
          ], (k) => `argc = ${argc + k}, argv[${idx}] = "NULL"`),
          correct: 0,
          explanation: `argc conta tutti i token incluso argv[0] ("${tokens[0]}") → argc = ${argc}; all'indice ${idx} si trova la stringa "${tokens[idx]}".`,
        };
      },
    },
    {
      id: "param_cap13_macro_no_parens",
      chapterId: "cap-13",
      sectionId: "cap-13-3",
      title: "Espansione testuale di macro #define senza parentesi",
      topic: "Preprocessore e macro",
      keywords: "#define macro parentesi precedenza",
      difficulty: "hard",
      generate() {
        const a = randInt(1, 4);
        const b = randInt(2, 5);
        const c = randInt(2, 4);
        const d = randInt(1, 5);
        // #define PROD(x, y) x * y -> PROD(a + b, c + d) = a + b * c + d
        const expandedVal = a + b * c + d;
        const intendedVal = (a + b) * (c + d);
        const code = `#define PROD(x, y) x * y\nint r = PROD(${a} + ${b}, ${c} + ${d});\nprintf("%d", r);`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Cosa stampa questo codice a causa dell'espansione testuale priva di parentesi?",
          code,
          options: makeOptions(expandedVal, [intendedVal, a * c + b * d, a + b + c + d], (k) => expandedVal + k + 2),
          correct: 0,
          explanation: `Il preprocessore sostituisce meccanicamente i parametri senza parentesi: ${a} + ${b} * ${c} + ${d} = ${a} + ${b * c} + ${d} = ${expandedVal} (anziché (${a}+${b})*(${c}+${d}) = ${intendedVal})!`,
        };
      },
    },

    // ==================== CAP. 14 ====================
    {
      id: "param_cap14_stack_lifo",
      chapterId: "cap-14",
      sectionId: "cap-14-3",
      title: "Traccia di operazioni push/pop su Pila (LIFO)",
      topic: "Pila (Stack — LIFO)",
      keywords: "stack pila push pop LIFO",
      difficulty: "easy",
      generate() {
        const a = randInt(10, 19);
        const b = randInt(20, 29);
        const c = randInt(30, 39);
        const d = randInt(40, 49);
        // push(a), push(b), pop(), push(c), push(d), pop() -> top is c!
        const pop1 = b;
        const pop2 = d;
        const ans = `pop()=${pop2}, poi cima=${c}`;
        const code = `push(&s, ${a});\npush(&s, ${b});\nint p1; pop(&s, &p1);\npush(&s, ${c});\npush(&s, ${d});\nint p2; pop(&s, &p2);\n// Cosa vale p2 e cosa rimane in cima alla Pila?`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Seguendo la politica LIFO della Pila, quali sono il valore di p2 e l'elemento che rimane in cima?",
          code,
          options: makeOptions(ans, [
            `pop()=${a}, poi cima=${c}`,
            `pop()=${c}, poi cima=${d}`,
            `pop()=${pop2}, poi cima=${a}`,
          ], (k) => `pop()=${pop2 + k}`),
          correct: 0,
          explanation: `Dopo push(${a}), push(${b}) la cima è ${b}; il primo pop toglie ${b} (resta [${a}]). Poi push(${c}), push(${d}) danno cima ${d}: il secondo pop (p2) estrae ${d}, lasciando ${c} in cima sopra ${a}.`,
        };
      },
    },
    {
      id: "param_cap14_queue_fifo",
      chapterId: "cap-14",
      sectionId: "cap-14-3",
      title: "Traccia di operazioni enqueue/dequeue su Coda (FIFO)",
      topic: "Coda (Queue — FIFO)",
      keywords: "queue coda enqueue dequeue FIFO",
      difficulty: "easy",
      generate() {
        const a = randInt(1, 9);
        const b = randInt(10, 19);
        const c = randInt(20, 29);
        const d = randInt(30, 39);
        // enqueue(a), enqueue(b), dequeue()->a, enqueue(c), enqueue(d), dequeue()->b, head now c
        const code = `enqueue(&q, ${a});\nenqueue(&q, ${b});\nint d1; dequeue(&q, &d1);\nenqueue(&q, ${c});\nenqueue(&q, ${d});\nint d2; dequeue(&q, &d2);\n// Cosa vale d2 e quale elemento ora è in testa (head)?`;
        const ans = `d2=${b}, in testa=${c}`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Seguendo la politica FIFO della Coda, quali valori assumono d2 e la testa della coda?",
          code,
          options: makeOptions(ans, [
            `d2=${d}, in testa=${a}`,
            `d2=${a}, in testa=${b}`,
            `d2=${c}, in testa=${d}`,
          ], (k) => `d2=${b + k}`),
          correct: 0,
          explanation: `FIFO: enqueue(${a}), enqueue(${b}) → [${a}, ${b}]; primo dequeue estrae ${a} (resta [${b}]); poi enqueue(${c}), enqueue(${d}) → [${b}, ${c}, ${d}]; secondo dequeue (d2) estrae ${b}, lasciando ${c} in testa!`,
        };
      },
    },

    // ==================== CAP. 15 ====================
    {
      id: "param_cap15_bubble_pass1",
      chapterId: "cap-15",
      sectionId: "cap-15-1",
      title: "Stato dell'array dopo 1 passata di Bubble Sort",
      topic: "Bubble Sort traccia",
      keywords: "bubble sort passata adiacenti ordinamento",
      difficulty: "medium",
      generate() {
        const base = shuffle([1, 2, 4, 6, 8]);
        // ensure not already sorted
        if (base[0] < base[1] && base[1] < base[2] && base[2] < base[3] && base[3] < base[4]) {
          const t = base[0]; base[0] = base[4]; base[4] = t;
        }
        const a = base.slice();
        for (let j = 0; j < a.length - 1; j++) {
          if (a[j] > a[j + 1]) {
            const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
          }
        }
        // also compute selection 1st pass and sorted as plausible distractors
        const sel = base.slice();
        let minIdx = 0;
        for (let j = 1; j < sel.length; j++) if (sel[j] < sel[minIdx]) minIdx = j;
        const ts = sel[0]; sel[0] = sel[minIdx]; sel[minIdx] = ts;

        const sorted = base.slice().sort((x, y) => x - y);
        const ins1 = base.slice();
        if (ins1[1] < ins1[0]) { const ti = ins1[0]; ins1[0] = ins1[1]; ins1[1] = ti; }

        const fmt = (arr) => "[" + arr.join(", ") + "]";
        const code = `int a[5] = {${base.join(", ")}};\n// Si esegue SOLO la prima passata (i = 0) del Bubble Sort crescente`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Come appare l'array esattamente al termine della PRIMA passata esterna (i = 0) del Bubble Sort?",
          code,
          options: makeOptions(fmt(a), [fmt(sel), fmt(sorted), fmt(ins1), fmt(base), fmt(base.slice().reverse())], (k) => {
            const r = sorted.slice();
            const i = k % 5;
            const j = (i + 1 + Math.floor(k / 5)) % 5;
            const t = r[i]; r[i] = r[j]; r[j] = t;
            return fmt(r);
          }),
          correct: 0,
          explanation: `Confrontando e scambiando le coppie adiacenti da sinistra a destra su ${fmt(base)}, l'elemento massimo (8) risale fino all'ultima cella producendo ${fmt(a)}.`,
        };
      },
    },
    {
      id: "param_cap15_selection_pass",
      chapterId: "cap-15",
      sectionId: "cap-15-3",
      title: "Stato e confronti nel Selection Sort",
      topic: "Selection Sort traccia",
      keywords: "selection sort minimo passata scambio",
      difficulty: "medium",
      generate() {
        const base = shuffle([3, 7, 1, 9, 5]);
        if (base[0] === 1) { base[0] = base[2]; base[2] = 1; }
        const sel1 = base.slice();
        let minIdx = 0;
        for (let j = 1; j < sel1.length; j++) if (sel1[j] < sel1[minIdx]) minIdx = j;
        const tmp = sel1[0]; sel1[0] = sel1[minIdx]; sel1[minIdx] = tmp;

        const bub1 = base.slice();
        for (let j = 0; j < bub1.length - 1; j++) {
          if (bub1[j] > bub1[j + 1]) { const t = bub1[j]; bub1[j] = bub1[j + 1]; bub1[j + 1] = t; }
        }
        const sorted = base.slice().sort((x, y) => x - y);
        const ins1 = base.slice();
        if (ins1[1] < ins1[0]) { const t = ins1[0]; ins1[0] = ins1[1]; ins1[1] = t; }

        const fmt = (arr) => "[" + arr.join(", ") + "]";
        const code = `int a[5] = {${base.join(", ")}};\n// Si esegue SOLO il primo passo (i = 0) del Selection Sort crescente`;
        return {
          id: this.id,
          chapterId: this.chapterId,
          sectionId: this.sectionId,
          topic: this.topic,
          difficulty: this.difficulty,
          isParametric: true,
          question: "Come appare l'array dopo la PRIMA iterazione (i = 0) del Selection Sort?",
          code,
          options: makeOptions(fmt(sel1), [fmt(bub1), fmt(sorted), fmt(ins1), fmt(base)], (k) => {
            const r = sorted.slice();
            const i = k % 5;
            const j = (i + 1 + Math.floor(k / 5)) % 5;
            const t = r[i]; r[i] = r[j]; r[j] = t;
            return fmt(r);
          }),
          correct: 0,
          explanation: `Al passo i = 0, Selection Sort cerca il minimo in tutta la coda (1 all'indice ${minIdx}) e lo scambia direttamente con a[0] (${base[0]}), ottenendo ${fmt(sel1)}.`,
        };
      },
    },
  ];

  window.QUIZ_PARAMETRIC = GENERATORS;
})();
