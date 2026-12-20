// main.typ - Documento Finale Completo: Strutture Discrete – Parte I
#import "template.typ": *

#show: project.with(
  title: "Strutture Discrete – Parte I: Logica Proposizionale, Insiemi e Relazioni",
  subtitle: "Versione Semplificata e Completa per la Preparazione dell'Esame",
  author: "Tutor Universitario di Informatica"
)

// FRONTESPIZIO ELEGANTE E ACCADEMICO
#align(center)[
  #v(2cm)
  #rect(
    width: 100%,
    fill: rgb("1a365d"),
    radius: 6pt,
    inset: (x: 20pt, y: 25pt)
  )[
    #text(size: 22pt, weight: "bold", fill: white)[STRUTTURE DISCRETE]\
    #v(6pt)
    #text(size: 15pt, weight: "medium", fill: rgb("bfdbfe"))[PARTE I: LOGICA PROPOSIZIONALE, INSIEMI E RELAZIONI]\
    #v(10pt)
    #text(size: 11pt, fill: rgb("e2e8f0"))[Basato sulle lezioni del Prof. V. Cutello – Dipartimento di Informatica]
  ]

  #v(1.5cm)

  #rect(
    width: 90%,
    fill: rgb("f8fafc"),
    stroke: 1pt + rgb("cbd5e1"),
    radius: 6pt,
    inset: (x: 18pt, y: 16pt)
  )[
    #text(size: 12pt, weight: "bold", fill: rgb("1e293b"))[GUIDA COMPLETA E DETTAGLIATA PER LA PREPARAZIONE DELL'ESAME]\
    #v(6pt)
    #text(size: 10pt, fill: rgb("475569"))[
      Trattazione esaustiva, rigorosa e semplificata di tutte le 129 slide del corso.\
      Include ogni definizione formale, notazione originale, teorema con dimostrazione passo per passo,\
      tutte le tavole di verità complete, diagrammi concettuali e la risoluzione integrale di tutti gli esercizi.
    ]
  ]

  #v(2cm)

  #grid(
    columns: (1fr, 1fr),
    align: (left, right),
    [
      #text(weight: "bold", size: 10pt, fill: rgb("334155"))[Destinatari:]\
      #text(size: 9.5pt)[Studenti del Corso di Laurea in Informatica]\
      #text(size: 9.5pt)[Primo Anno – Canale Unico]
    ],
    [
      #text(weight: "bold", size: 10pt, fill: rgb("334155"))[Riferimento Slide:]\
      #text(size: 9.5pt)[Slide Beamer 1 – 129 (Tutte incluse)]\
      #text(size: 9.5pt)[Tracciamento puntuale per paragrafo]
    ]
  )
]

#pagebreak()

// INDICE GENERALE DEI CONTENUTI
#v(1em)
#outline(
  title: [Indice Generale dei Contenuti],
  depth: 2,
  indent: auto
)

#v(1.5em)
#line(length: 100%, stroke: 0.5pt + rgb("cbd5e1"))
#v(1em)

#didatticabox("Guida allo studio e tracciabilità delle Slide", [
  Il presente volume è strutturato per permettere allo studente di preparare l'intero modulo di esame senza dover consultare le slide originali. Ciascun paragrafo, definizione, teorema ed esercizio riporta accanto al titolo il contrassegno esplicito della slide di riferimento (es. `#slidebadge("14")` o `#slidebadge("28–29")`). Le integrazioni didattiche e i commenti intuitivi del tutor sono contrassegnati dal prefisso *[Aggiunta didattica]*.
])

#pagebreak()

// INCLUSIONE DEI QUATTRO CAPITOLI
#include "cap1_logica.typ"

#pagebreak()

#include "cap2_insiemi.typ"

#pagebreak()

#include "cap3_relazioni.typ"

#pagebreak()

#include "cap4_hitting_set.typ"
