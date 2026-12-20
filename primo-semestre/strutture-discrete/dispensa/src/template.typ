// template.typ - Sistema di stile e layout ottimizzato per Strutture Discrete Parte 1

#let primary-color = rgb("1a365d")    // Blu accademico profondo
#let blue-bg = rgb("f0f7ff")          // Sfondo box definizione
#let blue-border = rgb("0066cc")      // Bordo box definizione
#let green-bg = rgb("f0fdf4")         // Sfondo box teorema
#let green-border = rgb("16a34a")     // Bordo box teorema
#let orange-bg = rgb("fff7ed")        // Sfondo box trabocchetto/attenzione
#let orange-border = rgb("ea580c")    // Bordo box trabocchetto
#let purple-bg = rgb("faf5ff")        // Sfondo aggiunta didattica
#let purple-border = rgb("9333ea")    // Bordo aggiunta didattica
#let gray-bg = rgb("f8fafc")          // Sfondo esempi ed esercizi
#let gray-border = rgb("64748b")      // Bordo esempi ed esercizi

#let project(title: "", subtitle: "", author: "", doc) = {
  set document(title: title, author: author)
  set page(
    paper: "a4",
    margin: (x: 1.6cm, top: 1.9cm, bottom: 1.9cm),
    header: context {
      if here().page() > 2 {
        text(size: 8.5pt, fill: rgb("64748b"))[
          #grid(
            columns: (1fr, 1fr),
            align: (left, right),
            [Strutture Discrete – Parte I: Logica, Insiemi e Relazioni],
            [Prof. V. Cutello – Appunti Semplificati]
          )
          #v(-3pt)
          #line(length: 100%, stroke: 0.5pt + rgb("cbd5e1"))
        ]
      }
    },
    footer: context {
      if here().page() > 1 {
        text(size: 8.5pt, fill: rgb("64748b"))[
          #line(length: 100%, stroke: 0.5pt + rgb("cbd5e1"))
          #v(2pt)
          #grid(
            columns: (1fr, 1fr),
            align: (left, right),
            [Guida Completa di Preparazione all'Esame],
            [Pagina #here().page() di #counter(page).final().at(0)]
          )
        ]
      }
    }
  )

  // Tipografia curata e leggibile (font 10pt)
  set text(
    font: ("New Computer Modern", "Liberation Serif", "Times New Roman"),
    size: 10pt,
    lang: "it"
  )

  set par(
    justify: true,
    leading: 0.54em,
    first-line-indent: 0pt
  )

  set table(
    inset: (x: 5pt, y: 3pt),
    stroke: 0.5pt + rgb("cbd5e1")
  )

  show heading: it => {
    set text(fill: primary-color)
    if it.level == 1 {
      v(0.8em, weak: true)
      text(size: 14pt, weight: "bold")[#it.body]
      v(0.35em, weak: true)
    } else if it.level == 2 {
      v(0.65em, weak: true)
      text(size: 11.5pt, weight: "bold")[#it.body]
      v(0.25em, weak: true)
    } else if it.level == 3 {
      v(0.5em, weak: true)
      text(size: 10.5pt, weight: "bold")[#it.body]
      v(0.2em, weak: true)
    } else {
      v(0.4em, weak: true)
      text(size: 10pt, weight: "bold")[#it.body]
      v(0.15em, weak: true)
    }
  }

  show table.cell.where(y: 0): set text(weight: "bold", fill: white)
  show table.cell.where(y: 0): set table.cell(fill: rgb("1e293b"))

  doc
}

// Box per Definizioni formali (Azzurro)
#let defbox(title, body) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: blue-bg,
    stroke: (left: 3.5pt + blue-border, rest: 0.5pt + rgb("bfdbfe")),
    radius: (right: 3pt),
    inset: (x: 9pt, y: 5.5pt)
  )[
    #text(weight: "bold", fill: blue-border)[#title]
    #v(1.5pt)
    #body
  ]
  v(0.15em)
}

// Box per Teoremi e Proprietà (Verde)
#let thmbox(title, body) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: green-bg,
    stroke: (left: 3.5pt + green-border, rest: 0.5pt + rgb("bbf7d0")),
    radius: (right: 3pt),
    inset: (x: 9pt, y: 5.5pt)
  )[
    #text(weight: "bold", fill: green-border)[#title]
    #v(1.5pt)
    #body
  ]
  v(0.15em)
}

// Box per Attenzione ai trabocchetti / Errori comuni (Arancione)
#let warnbox(title, body) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: orange-bg,
    stroke: (left: 3.5pt + orange-border, rest: 0.5pt + rgb("fed7aa")),
    radius: (right: 3pt),
    inset: (x: 9pt, y: 5.5pt)
  )[
    #text(weight: "bold", fill: orange-border)[#title]
    #v(1.5pt)
    #body
  ]
  v(0.15em)
}

// Box per Aggiunte didattiche (Viola)
#let didatticabox(title, body) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: purple-bg,
    stroke: (left: 3.5pt + purple-border, rest: 0.5pt + rgb("e9d5ff")),
    radius: (right: 3pt),
    inset: (x: 9pt, y: 5.5pt)
  )[
    #text(weight: "bold", fill: purple-border)[#title]
    #v(1.5pt)
    #body
  ]
  v(0.15em)
}

// Box per Esercizi ed Esempi (Grigio scuro / Ardesia)
#let eserciziobox(title, body) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: gray-bg,
    stroke: (left: 3.5pt + gray-border, rest: 0.5pt + rgb("e2e8f0")),
    radius: (right: 3pt),
    inset: (x: 9pt, y: 5.5pt)
  )[
    #text(weight: "bold", fill: rgb("334155"))[#title]
    #v(1.5pt)
    #body
  ]
  v(0.15em)
}

// Badge per riferimenti a slide
#let slidebadge(num) = {
  box(
    fill: rgb("e2e8f0"),
    radius: 3pt,
    inset: (x: 3.5pt, y: 1pt),
    baseline: 0%
  )[#text(size: 8pt, weight: "bold", fill: rgb("1e293b"))[Slide #num]]
}

// Riquadro per Mini-Riepilogo
#let riepilogo(items) = {
  v(0.15em)
  rect(
    width: 100%,
    fill: rgb("f8fafc"),
    stroke: 0.5pt + rgb("cbd5e1"),
    radius: 3pt,
    inset: (x: 9pt, y: 5pt)
  )[
    #text(weight: "bold", size: 8.5pt, fill: primary-color)[📌 Punti chiave da ricordare:]
    #v(1.5pt)
    #set text(size: 8.5pt)
    #items
  ]
  v(0.15em)
}
