// cap1_logica.typ - Capitolo 1: Logica Proposizionale (Slide 1–30)
#import "template.typ": *

= Capitolo 1: Logica Proposizionale #slidebadge("1–30")

== 1.1 Introduzione e Cenni Storici #slidebadge("1–4")

*In parole semplici:*
La logica proposizionale è lo strumento matematico fondamentale per formalizzare il ragionamento umano e determinare in modo inequivocabile se un'affermazione complessa è vera o falsa a partire dalla verità delle sue parti più elementari. È il linguaggio nativo su cui poggia l'intera architettura dell'informatica moderna e dei calcolatori elettronici.

#defbox("Contesto Storico e Origini [Slide 4]", [
  - *Scuola Stoica (III sec. a.C.):* La logica proposizionale viene inizialmente sviluppata dalla scuola filosofica degli Stoici, con figura di spicco in *Crisippo di Soli*. Gran parte degli scritti originali andò purtroppo perduta.
  - *Sviluppo Moderno:* Molti secoli dopo, attraverso i contributi prima di *Gottfried Wilhelm Leibniz* (con l'idea di un _calculus ratiocinator_) e successivamente di *George Boole* (1815–1864) e *Augustus De Morgan* (1806–1871), la logica viene formalizzata algebricamente.
  - *Logica Booleana:* In onore di George Boole, la logica proposizionale bivalente è universalmente nota come *Logica Booleana*, fondamento dell'algebra commutativa binaria utilizzata nella progettazione dei circuiti digitali.
])

== 1.2 Il Linguaggio della Logica: Sintassi e Semantica #slidebadge("5–7")

*In parole semplici:*
Ogni volta che comunichiamo con un computer o definiamo un sistema formale, dobbiamo separare nettamente le *regole grammaticali* di scrittura (come si combinano i simboli) dal *significato* effettivo di quelle sequenze di simboli (se corrispondono a una verità o a una falsità).

#defbox("Sintassi vs Semantica [Slide 5]", [
  Le logiche sono *linguaggi formali* ideati per rappresentare informazioni da cui trarre conclusioni certe. Ogni linguaggio logico è costituito dalla composizione inscindibile di due parti fondamentali:
  + *Sintassi:* definisce l'alfabeto dei simboli e le regole grammaticali di formazione che stabiliscono quali sequenze di simboli costituiscono formule ben formate (frasi corrette del linguaggio).
  + *Semantica:* definisce il significato delle frasi; nel caso delle formule logiche, ne determina la *veridicità*, ovvero se una formula è vera oppure falsa rispetto a una data interpretazione del mondo.
])

=== Tipi di Logiche e Assunzioni Ontologiche #slidebadge("6")

I linguaggi logici si differenziano per ciò che assumono come elementi "primitivi" esistenti nel loro universo di discorso (*assunzioni ontologiche*) e per l'insieme dei *valori di verità* ammessi:

#align(center)[
#table(
  columns: (2.2fr, 2.8fr, 2fr),
  align: (left, left, center),
  [Linguaggio], [Assunzioni Ontologiche (Cosa esiste?)], [Valori di Verità],
  [*Logica Proposizionale*], [Fatti (proposizioni indivisibili)], [*Vero / Falso* ($T / F$ o $1 / 0$)],
  [*Logica del Primo Ordine*], [Oggetti, proprietà e relazioni su oggetti], [Vero / Falso],
  [*Logica Temporale*], [Fatti, scorrere del tempo e relazioni su oggetti], [Vero / Falso],
  [*Logica Probabilistica*], [Fatti, tempo e relazioni su oggetti], [Grado di credenza $[0, 1]$]
)
]

=== La Natura della Logica Proposizionale #slidebadge("7")

#defbox("Definizione Formale di Proposizione [Slide 7]", [
  La *logica proposizionale* è la forma di logica più semplice. È intrinsecamente connessa al mondo binario ${0, 1}$ dei calcolatori elettronici.
  
  Una *proposizione* è un'affermazione dichiarativa che possiede la proprietà fondamentale di essere *vera* oppure *falsa*, ma *non entrambe contemporaneamente*.
])

*Spiegazione dettagliata:*
Questa definizione sancisce due principi metafisici ed epistemologici cardine:
+ *Principio di Bivalenza:* esistono solo due possibili valori di verità, non esistono sfumature o stati intermedi.
+ *Principio di Non Contraddizione:* una frase non può essere simultaneamente vera e falsa nel medesimo contesto.
Frasi come "Che ore sono?" (domanda), "Chiudi la porta!" (comando) o "Questa frase è falsa" (antinomia/paradosso) *non* sono proposizioni logiche.

#warnbox("Attenzione ai trabocchetti: Frasi soggettive non sono proposizioni!", [
  Affermazioni vaghe o soggettive come "Questo film è bellissimo" o "Oggi fa freddo" non sono proposizioni logiche ben definite, poiché non ammettono un valore di verità oggettivo e univoco (vero o falso per chiunque).
])

== 1.3 Sintassi: Variabili, Connettivi e Formule #slidebadge("8–10")

*In parole semplici:*
Per costruire espressioni logiche, partiamo da "mattoncini" elementari (le variabili proposizionali) e li leghiamo insieme usando operatori logici (chiamati connettivi), esattamente come in aritmetica si legano i numeri con $+$, $-$, e $times$.

#defbox("Vocabolario e Connettivi Logici [Slide 8]", [
  - *Vocabolario:* Un insieme di *variabili proposizionali* denotato con $cal(P) = {p, q, r, dots, p_1, p_2, dots}$.
  - *Valori di verità:* Ciascuna variabile può assumere unicamente due valori:
    - *1* oppure *Vero* (_True_, abbreviato con $T$);
    - *0* oppure *Falso* (_False_, abbreviato con $F$).
  - *Formule atomiche:* Ogni variabile proposizionale isolata $p in cal(P)$ è già, di per sé, una formula proposizionale elementare (atomo).
  - *Connettivi logici fondamentali:*
    - $not$ : *negazione* (si legge "non" o _not_);
    - $or$ : *disgiunzione inclusiva* (si legge "o", "oppure" o _or_);
    - $and$ : *congiunzione* (si legge "e" o _and_);
    - $arrow.r.double$ : *implicazione logica* (si legge "se ... allora ..." oppure "implica");
    - $arrow.l.r.double$ : *coimplicazione logica* (si legge "se e solo se" oppure "doppia implicazione").
])

=== Regole di Formazione delle Formule Ben Formate (WFF) #slidebadge("9")

#defbox("Costruzione Induttiva delle Formule Proposizionali [Slide 9]", [
  L'insieme di tutte le formule ben formate della logica proposizionale è definito ricorsivamente come segue:
  + *Base dell'induzione:* Ogni variabile proposizionale $p in cal(P)$ è una formula.
  + *Passo induttivo:* Se $P$ e $Q$ sono formule, allora:
    - $(not P)$ è una formula;
    - $(P or Q)$ è una formula;
    - $(P and Q)$ è una formula;
    - $(P arrow.r.double Q)$ è una formula;
    - $(P arrow.l.r.double Q)$ è una formula.
  + *Chiusura:* Nient'altro è una formula proposizionale se non generato applicando un numero finito di volte le regole 1 e 2.
])

=== Ordine di Precedenza e Parentesi #slidebadge("10")

Nelle espressioni logiche, l'ordine di applicazione dei connettivi segue una gerarchia di precedenza standard, che può essere modificata a piacere mediante le parentesi tonde:
+ *Precedenza massima:* La negazione $not$ lega più strettamente di qualunque altro operatore e si applica immediatamente al termine adiacente.
+ *Stessa precedenza:* I connettivi binari $and$ e $or$ hanno pari livello di precedenza e, in assenza di parentesi esplicite, si associano da sinistra verso destra.
+ *Connettivi condizionali:* L'implicazione $arrow.r.double$ e la coimplicazione $arrow.l.r.double$ hanno precedenza inferiore rispetto a $and$ e $or$.

*Esempi delle slide:*
- $not p or q$ significa $(not p) or q$: la negazione si applica unicamente alla variabile atomica $p$.
- $not (p or q)$ significa che la negazione si applica all'intera formula composta $(p or q)$.

#didatticabox("Aggiunta didattica: Buona pratica di scrittura", [
  Sebbene le regole di precedenza stabiliscano un ordine univoco, in informatica è sempre raccomandato usare parentesi esplicite per evitare ogni ambiguità visiva e facilitare la lettura degli algoritmi di parsing (es. scrivere $(p and q) or r$ invece di $p and q or r$).
])

== 1.4 Semantica: Interpretazione e Tavole di Verità #slidebadge("11–14")

*In parole semplici:*
Una formula proposizionale sintattica (fatta di simboli astratti) non ha un valore di verità finché non decidiamo quale valore attribuire a ciascuna delle sue lettere. Un'interpretazione è proprio l'assegnazione di valori Vero o Falso alle variabili, a partire dalla quale calcoliamo deterministicamente la verità dell'intera espressione.

#defbox("Definizione Formale di Interpretazione [Slide 11]", [
  Un'*interpretazione* $I$ sull'insieme delle variabili proposizionali $cal(P)$ è una funzione totale:
  $ I : cal(P) arrow.r {0, 1} quad upright("oppure equivalentemente") quad I : cal(P) arrow.r {T, F} $
  Date due formule arbitrarie $P_1$ e $P_2$, l'estensione semantica di $I$ all'insieme di tutte le formule ben formate assegna un valore calcolato induttivamente come segue:
  - $I(not P_1)$ è vera se e solo se $I(P_1)$ è falsa.
  - $I(P_1 or P_2)$ è vera se e solo se almeno una tra $I(P_1)$ e $I(P_2)$ è vera.
  - $I(P_1 and P_2)$ è vera se e solo se sia $I(P_1)$ sia $I(P_2)$ sono contemporaneamente vere.
  - $I(P_1 arrow.r.double P_2)$ è vera se $I(P_1)$ è falsa oppure se $I(P_2)$ è vera (ovvero è falsa solo se l'antecedente $P_1$ è vero e il conseguente $P_2$ è falso).
  - $I(P_1 arrow.l.r.double P_2)$ è vera se e solo se $I(P_1 arrow.r.double P_2)$ è vera e $I(P_2 arrow.r.double P_1)$ è pure vera (ovvero hanno il medesimo valore di verità).
])

=== Esempi nel Linguaggio Naturale e Matematico #slidebadge("12–13")

Le slide illustrano il comportamento dei connettivi attraverso affermazioni del senso comune e della matematica:

#align(center)[
#table(
  columns: (1fr, 1fr),
  align: (left, left),
  [Proposizioni Vere], [Proposizioni False],
  [Roma è la capitale d'Italia], [Catania è la capitale d'Italia],
  [$3 > 2$], [$2 > 3$],
  [Non è vero che Catania è la capitale d'Italia], [Non è vero che Roma è la capitale d'Italia],
  [Non è vero che $2 > 3$], [Non è vero che $3 > 2$]
)
]

*Esempi con Congiunzione "e" ($P_1 and P_2$) e Disgiunzione "o" ($P_1 or P_2$) [Slide 13]:*
- $P_1$: "Roma è la capitale d'Italia" (Vero), $P_2$: "Catania è il capoluogo della Sicilia" (Falso)
  $arrow.r.double P_1 and P_2$ è *Falso*; mentre $P_1 or P_2$ è *Vero*.
- $P_1$: "Roma è la capitale d'Italia" (Vero), $P_2$: "Palermo è il capoluogo della Sicilia" (Vero)
  $arrow.r.double P_1 and P_2$ è *Vero*; mentre $P_1 or P_2$ è *Vero*.
- $P_1$: "Milano è la capitale d'Italia" (Falso), $P_2$: "Non è vero che Catania è il capoluogo" (Vero)
  $arrow.r.double P_1 and P_2$ è *Falso*; mentre $P_1 or P_2$ è *Vero*.
- $P_1$: "Milano è la capitale d'Italia" (Falso), $P_2$: "Catania è il capoluogo della Sicilia" (Falso)
  $arrow.r.double P_1 and P_2$ è *Falso*; mentre $P_1 or P_2$ è *Falso*.

=== Tavole della Verità Complete dei Connettivi Fondamentali #slidebadge("14")

Una *tavola di verità* elenca esaustivamente tutte le combinazioni possibili di valori di verità assegnabili alle variabili, calcolando il valore assunto dalla formula composta.

#grid(
  columns: (1fr, 1.2fr, 1.2fr),
  gutter: 12pt,
  [
    #align(center)[*Negazione*]
    #table(
      columns: (1fr, 1fr),
      align: center,
      [$p$], [$not p$],
      [$T$], [$F$],
      [$F$], [$T$]
    )
  ],
  [
    #align(center)[*Congiunzione*]
    #table(
      columns: (1fr, 1fr, 1.2fr),
      align: center,
      [$p$], [$q$], [$p and q$],
      [$F$], [$F$], [$F$],
      [$F$], [$T$], [$F$],
      [$T$], [$F$], [$F$],
      [$T$], [$T$], [$T$]
    )
  ],
  [
    #align(center)[*Disgiunzione*]
    #table(
      columns: (1fr, 1fr, 1.2fr),
      align: center,
      [$p$], [$q$], [$p or q$],
      [$F$], [$F$], [$F$],
      [$F$], [$T$], [$T$],
      [$T$], [$F$], [$T$],
      [$T$], [$T$], [$T$]
    )
  ]
)

#v(8pt)

#grid(
  columns: (1fr, 1fr),
  gutter: 20pt,
  [
    #align(center)[*Implicazione Materiale*]
    #table(
      columns: (1fr, 1fr, 1.3fr),
      align: center,
      [$p$], [$q$], [$p arrow.r.double q$],
      [$F$], [$F$], [*$T$*],
      [$F$], [$T$], [*$T$*],
      [$T$], [$F$], [$F$],
      [$T$], [$T$], [$T$]
    )
  ],
  [
    #align(center)[*Coimplicazione (Doppia Implicazione)*]
    #table(
      columns: (1fr, 1fr, 1.3fr),
      align: center,
      [$p$], [$q$], [$p arrow.l.r.double q$],
      [$F$], [$F$], [$T$],
      [$F$], [$T$], [$F$],
      [$T$], [$F$], [$F$],
      [$T$], [$T$], [$T$]
    )
  ]
)

#warnbox("Attenzione al trabocchetto dell'implicazione: 'Ex Falso Quodlibet'", [
  L'errore più comune tra gli studenti di Informatica riguarda la riga in cui $p = F$. Nella logica matematica standard (implicazione materiale), se l'ipotesi (antecedente) è falsa, l'implicazione $p arrow.r.double q$ è *automaticamente VERA*, indipendentemente dal valore di $q$. Una promessa condizionale ("Se piove, prendo l'ombrello") risulta violata *solo e soltanto se* piove e non prendo l'ombrello ($T arrow.r.double F = F$). Se non piove, la promessa non è stata infranta!
])

== 1.5 Soddisfacibilità, Insoddisfacibilità e Tautologie #slidebadge("15–17")

*In parole semplici:*
Una formula logica può essere vera qualche volta (a seconda dei dati in input), mai vera (una contraddizione intrinseca), oppure vera sempre, in ogni possibile universo.

#defbox("Classificazione Semantica delle Formule [Slide 15]", [
  Sia data una formula logica ben formata $P$:
  - *Soddisfacibile:* $P$ si dice soddisfacibile se *esiste almeno una* interpretazione $I$ tale che $I(P) = T$ (la sua colonna nella tavola di verità contiene almeno un $T$).
  - *Insoddisfacibile (o Contraddizione):* $P$ si dice insoddisfacibile se *non esiste alcuna* interpretazione che la renda vera, ossia per ogni interpretazione $I$ si ha $I(P) = F$ (colonna composta solo da $F$).
  - *Tautologia (o Formula Valida):* $P$ si dice tautologia o valida se risulta vera *per ogni possibile interpretazione* $I$, ossia per ogni assegnazione $I(P) = T$ (colonna composta solo da $T$). Notazione: $models P$.
])

#thmbox("Teorema di Dualità tra Validità e Insoddisfacibilità [Slide 15]", [
  Una formula proposizionale $P$ è una tautologia (valida) se e solo se la sua negazione $not P$ è insoddisfacibile:
  $ models P quad arrow.l.r.double quad (not P upright(" è insoddisfacibile")) $
  *Dimostrazione:* $P$ è valida $arrow.l.r.double$ per ogni interpretazione $I$, $I(P) = T$. Dalla semantica della negazione, $I(not P) = F$ per ogni $I$, il che per definizione coincide con l'insoddisfacibilità di $not P$.
])

=== Esempi Svolti con Tavole di Verità Complete #slidebadge("15–16")

Dimostriamo lo status semantico delle tre formule presentate nelle slide:

#eserciziobox("Esempio 1: Formula Soddisfacibile [Slide 16]", [
  Analizziamo la formula: $Phi_1 = p and (q or not p)$
  #align(center)[
  #table(
    columns: (1fr, 1fr, 1.2fr, 1.5fr),
    align: center,
    [$p$], [$q$], [$q or not p$], [$p and (q or not p)$],
    [$F$], [$F$], [$T$], [$F$],
    [$F$], [$T$], [$T$], [$F$],
    [$T$], [$F$], [$F$], [$F$],
    [$T$], [$T$], [$T$], [*$T$*]
  )
  ]
  *Conclusione:* Poiché per l'interpretazione $I(p)=T, I(q)=T$ la formula vale $T$, la formula è *soddisfacibile*. Non è una tautologia perché assume anche il valore $F$.
])

#eserciziobox("Esempio 2: Formula Insoddisfacibile [Slide 16]", [
  Analizziamo la formula: $Phi_2 = p and (q or not p) and (not q or not p)$
  #align(center)[
  #table(
    columns: (1fr, 1fr, 1.2fr, 1.2fr, 2fr),
    align: center,
    [$p$], [$q$], [$q or not p$], [$not q or not p$], [$p and (q or not p) and (not q or not p)$],
    [$F$], [$F$], [$T$], [$T$], [$F$],
    [$F$], [$T$], [$T$], [$T$], [$F$],
    [$T$], [$F$], [$F$], [$T$], [$F$],
    [$T$], [$T$], [$T$], [$F$], [$F$]
  )
  ]
  *Conclusione:* La colonna finale contiene esclusivamente il valore $F$. Pertanto la formula è *insoddisfacibile* (contraddizione logica).
])

#eserciziobox("Esempio 3: Formula Tautologica (Valida) [Slide 16]", [
  Analizziamo la formula: $Phi_3 = p arrow.r.double (not p arrow.r.double q)$
  #align(center)[
  #table(
    columns: (1fr, 1fr, 1.4fr, 2fr),
    align: center,
    [$p$], [$q$], [$not p arrow.r.double q$], [$p arrow.r.double (not p arrow.r.double q)$],
    [$F$], [$F$], [$F$], [*$T$*],
    [$F$], [$T$], [$T$], [*$T$*],
    [$T$], [$F$], [$T$], [*$T$*],
    [$T$], [$T$], [$T$], [*$T$*]
  )
  ]
  *Conclusione:* La colonna finale contiene solo il valore $T$ per ogni riga. La formula è una *tautologia*.
])

=== I Princìpi Fondamentali della Logica Classica #slidebadge("17")

#thmbox("Principi di Base della Logica Classica [Slide 17]", [
  Per qualsiasi proposizione $p$, valgono le due formule fondamentali:
  + *Principio del Terzo Escluso (Tertium non datur):*
    $ p or not p quad upright("è una tautologia (sempre vera)") $
    Ogni affermazione è vera oppure è falsa: non esiste una terza alternativa.
  + *Principio di Non Contraddizione:*
    $ p and not p quad upright("è insoddisfacibile (sempre falsa)") $
    Nessuna affermazione può essere contemporaneamente vera e falsa.
])

== 1.6 Equivalenza Logica e Proprietà Algebriche #slidebadge("18–19")

*In parole semplici:*
Due formule possono essere scritte con simboli e connettivi del tutto diversi, ma produrre esattamente gli stessi risultati logici per ogni possibile combinazione degli input. In tal caso sono intercambiabili a tutti gli effetti.

#defbox("Equivalenza Logica o Equi-soddisfacibilità [Slide 18]", [
  Due formule $P$ e $Q$ aventi le stesse variabili proposizionali si dicono *logicamente equivalenti* (o *equi-soddisfacibili*), e si denota con:
  $ P equiv Q $
  se e solo se, per ogni possibile interpretazione $I$ assegnata alle variabili, $P$ risulta vera se e solo se $Q$ risulta vera:
  $ P equiv Q quad arrow.l.r.double quad forall I, I(P) = I(Q) quad arrow.l.r.double quad models (P arrow.l.r.double Q) $
])

=== Tavola Sinottica delle Proprietà e Leggi di Equivalenza #slidebadge("18–19")

#thmbox("Proprietà Algebriche dei Connettivi Logici [Slide 18–19]", [
  - *Commutatività:*
    $ p or q equiv q or p quad upright("e") quad p and q equiv q and p $
  - *Associatività:*
    $ p or (q or r) equiv (p or q) or r quad upright("e") quad p and (q and r) equiv (p and q) and r $
  - *Idempotenza:*
    $ p or p equiv p quad upright("e") quad p and p equiv p $
  - *Doppia Negazione:*
    $ not (not p) equiv p $
  - *Contrapposizione (o Contronominale):*
    $ p arrow.r.double q equiv not q arrow.r.double not p $
  - *Eliminazione dell'Implicazione:*
    $ p arrow.r.double q equiv not p or q $
  - *Eliminazione della Doppia Implicazione:*
    $ p arrow.l.r.double q equiv (p arrow.r.double q) and (q arrow.r.double p) equiv (not p or q) and (not q or p) $
  - *Leggi di De Morgan:*
    $ not (p or q) equiv not p and not q quad upright("(la negazione della disgiunzione è la congiunzione delle negazioni)") $
    $ not (p and q) equiv not p or not q quad upright("(la negazione della congiunzione è la disgiunzione delle negazioni)") $
  - *Distributività:*
    $ p and (q or r) equiv (p and q) or (p and r) quad (and upright(" su ") or) $
    $ p or (q and r) equiv (p or q) and (p or r) quad (or upright(" su ") and) $
])

#warnbox("Attenzione al trabocchetto: La distributività duale!", [
  In aritmetica classica vale la proprietà distributiva del prodotto sulla somma ($a times (b + c) = a b + a c$), ma *non* della somma sul prodotto ($a + (b times c) != (a+b) times (a+c)$). In logica proposizionale, invece, *entrambe le distributività sono valide*: $or$ si distribuisce su $and$, e $and$ si distribuisce su $or$. Non dimenticare la seconda forma!
])

== 1.7 Esercizi Guidati: Tavole di Verità e Aritmetica Booleana #slidebadge("20–21")

=== Esercizio 1: Costruzione Tavole di Verità di Formule a più variabili #slidebadge("20")

#eserciziobox("Testo dell'Esercizio [Slide 20]", [
  Costruire le tavole di verità complete delle seguenti 4 formule:
  + $Phi_1 = p and q and (r or s)$
  + $Phi_2 = p or q or (r and s)$
  + $Phi_3 = p and (q or (s and (not p or not q)))$
  + $Phi_4 = ((p or not q or r) and s) or t$
])

*Soluzione dettagliata:*

*1) Formula $Phi_1 = (p and q) and (r or s)$ (16 righe):*
Poiché vi è la congiunzione esterna con $(p and q)$, la formula è vera *solo* quando sia $p$ sia $q$ sono veri ($T$) E almeno uno tra $r$ ed $s$ è vero. Nelle 12 righe in cui $p=F$ o $q=F$, la formula vale immediatamente $F$.

#align(center)[
#table(
  columns: (1fr, 1fr, 1fr, 1fr, 1.2fr, 1.2fr, 1.6fr),
  align: center,
  [$p$], [$q$], [$r$], [$s$], [$p and q$], [$r or s$], [$Phi_1$],
  [$F$], [$F$], [$F$], [$F$], [$F$], [$F$], [$F$],
  [$F$], [$F$], [$F$], [$T$], [$F$], [$T$], [$F$],
  [$F$], [$F$], [$T$], [$F$], [$F$], [$T$], [$F$],
  [$F$], [$F$], [$T$], [$T$], [$F$], [$T$], [$F$],
  [$F$], [$T$], [$F$], [$F$], [$F$], [$F$], [$F$],
  [$F$], [$T$], [$F$], [$T$], [$F$], [$T$], [$F$],
  [$F$], [$T$], [$T$], [$F$], [$F$], [$T$], [$F$],
  [$F$], [$T$], [$T$], [$T$], [$F$], [$T$], [$F$],
  [$T$], [$F$], [$F$], [$F$], [$F$], [$F$], [$F$],
  [$T$], [$F$], [$F$], [$T$], [$F$], [$T$], [$F$],
  [$T$], [$F$], [$T$], [$F$], [$F$], [$T$], [$F$],
  [$T$], [$F$], [$T$], [$T$], [$F$], [$T$], [$F$],
  [$T$], [$T$], [$F$], [$F$], [$T$], [$F$], [$F$],
  [$T$], [$T$], [$F$], [$T$], [$T$], [$T$], [*$T$*],
  [$T$], [$T$], [$T$], [$F$], [$T$], [$T$], [*$T$*],
  [$T$], [$T$], [$T$], [$T$], [$T$], [$T$], [*$T$*]
)
]
*Valutazione:* $Phi_1$ è vera in 3 interpretazioni su 16. È quindi *soddisfacibile*.

*2) Formula $Phi_2 = (p or q) or (r and s)$ (16 righe):*
Per la disgiunzione, la formula è falsa *solo e soltanto se* tutte le parti sono false: $p=F$, $q=F$ e $(r and s)=F$. Dunque $Phi_2 = F$ per: $(F, F, F, F), (F, F, F, T), (F, F, T, F)$. In tutti gli altri 13 casi è *Vera*.

*3) Formula $Phi_3 = p and (q or (s and (not p or not q)))$:*
Semplifichiamo logicamente prima di tabellare:
- Se $p=F$, $Phi_3 = F$ (per via di $p and dots$).
- Se $p=T$, l'espressione diventa: $1 and (q or (s and (not 1 or not q))) equiv q or (s and not q)$.
- Poiché $q or (s and not q) equiv (q or s) and (q or not q) equiv q or s$.
Quindi la formula equivale semplicemente a: $p and (q or s)$. È vera se e solo se $p=T$ e almeno una tra $q$ ed $s$ è vera (indipendentemente da $r$).

*4) Formula $Phi_4 = ((p or not q or r) and s) or t$ (32 righe complessive):*
- Se $t=T$, la disgiunzione esterna rende la formula *Vera* per tutte le 16 assegnazioni con $t=T$.
- Se $t=F$, la formula vale $(p or not q or r) and s$:
  - Se $s=F$, vale $F$ (8 assegnazioni).
  - Se $s=T$, vale $p or not q or r$. Questa clausola ternaria è falsa in un unico caso: $p=F, not q=F (arrow.r.double q=T), r=F$.
  - Quindi per $t=F, s=T$, è vera in 7 casi e falsa in 1 solo: $(p, q, r, s, t) = (F, T, F, T, F)$.
- *Totale:* La formula è vera in $16 + 7 = 23$ combinazioni su 32, ed è falsa in 9 combinazioni. È *soddisfacibile*.

=== Esercizio 2: Aritmetica della Logica Booleana #slidebadge("21")

#eserciziobox("Verifica delle Formule Numeriche [Slide 21]", [
  Assumendo la codifica numerica binaria: $T = 1$ e $F = 0$, verificare che:
  + $not p equiv 1 - p$
  + $p or q equiv max(p, q)$
  + $p and q equiv min(p, q)$
  + $p arrow.r.double q equiv max(1 - p, q)$
  + $p arrow.l.r.double q equiv min(max(1 - p, q), max(p, 1 - q))$
])

*Soluzione:*
Verifichiamo le uguaglianze caso per caso calcolando direttamente i valori numerici:
+ *Negazione:*
  - Se $p = 1$, $1 - p = 1 - 1 = 0 = not p$.
  - Se $p = 0$, $1 - p = 1 - 0 = 1 = not p$. L'identità è verificata.
+ *Disgiunzione:*
  - $p=0, q=0 arrow.r.double max(0, 0) = 0$ ($F or F = F$).
  - $p=0, q=1 arrow.r.double max(0, 1) = 1$ ($F or T = T$).
  - $p=1, q=0 arrow.r.double max(1, 0) = 1$ ($T or F = T$).
  - $p=1, q=1 arrow.r.double max(1, 1) = 1$ ($T or T = T$). Coincide esattamente con la tavola di $or$.
+ *Congiunzione:*
  - $min(0, 0) = 0$, $min(0, 1) = 0$, $min(1, 0) = 0$, $min(1, 1) = 1$. Coincide con $p and q$.
+ *Implicazione:*
  Poiché $p arrow.r.double q equiv not p or q$, traducendo in operazioni numeriche otteniamo $max(1 - p, q)$. Verifichiamo:
  - $(p=0, q=0) arrow.r.double max(1 - 0, 0) = max(1, 0) = 1$ ($T$).
  - $(p=0, q=1) arrow.r.double max(1 - 0, 1) = max(1, 1) = 1$ ($T$).
  - $(p=1, q=0) arrow.r.double max(1 - 1, 0) = max(0, 0) = 0$ ($F$).
  - $(p=1, q=1) arrow.r.double max(1 - 1, 1) = max(0, 1) = 1$ ($T$).
+ *Coimplicazione:*
  Poiché $p arrow.l.r.double q equiv (p arrow.r.double q) and (q arrow.r.double p)$, sostituendo le espressioni numeriche di $and$ e di $arrow.r.double$:
  $ p arrow.l.r.double q = min(max(1 - p, q), max(1 - q, p)) = min(max(1 - p, q), max(p, 1 - q)) $
  - Se $p=q=1$: $min(max(0, 1), max(1, 0)) = min(1, 1) = 1$.
  - Se $p=q=0$: $min(max(1, 0), max(0, 1)) = min(1, 1) = 1$.
  - Se $p=1, q=0$: $min(max(0, 0), max(1, 1)) = min(0, 1) = 0$. Identità dimostrata.

== 1.8 Conseguenza Logica (Giustificazione) #slidebadge("22–23")

*In parole semplici:*
In matematica e informatica diciamo che una conclusione deriva rigorosamente da un insieme di premesse se è impossibile che le premesse siano tutte vere e la conclusione sia falsa.

#defbox("Definizione di Conseguenza Logica [Slide 22]", [
  Sia $cal(P)$ un insieme di proposizioni (formule dette *premesse*) e sia $P$ una proposizione (*conclusione*).
  Diciamo che $cal(P)$ *giustifica* $P$ o, equivalentemente, che $P$ è una *conseguenza logica* di $cal(P)$, e lo denotiamo con il simbolo:
  $ cal(P) models P $
  se e solo se *ogni interpretazione $I$ che soddisfa contemporaneamente tutte le formule di $cal(P)$ soddisfa anche $P$*.
])

#warnbox("Osservazione Fondamentale [Slide 22]", [
  Se la conclusione $P$ è vera sotto una certa interpretazione, *non deve necessariamente accadere che tutte le premesse in $cal(P)$ siano vere* per quella interpretazione.
  La relazione $cal(P) models P$ impone una condizione solo sulle righe in cui tutte le premesse sono contemporaneamente vere!
])

=== Esempio 1: Il Modus Ponens #slidebadge("22")

Dimostriamo con la tavola di verità che date le premesse $cal(P) = {p, p arrow.r.double q}$, la proposizione $q$ è conseguenza logica, ossia $cal(P) models q$:

#align(center)[
#table(
  columns: (1fr, 1fr, 1.3fr, 1fr, 2.5fr),
  align: center,
  [$p$], [$q$], [$p arrow.r.double q$], [$q$], [Stato delle premesse],
  [$F$], [$F$], [$T$], [$F$], [Premessa $p$ falsa (non è modello)],
  [$F$], [$T$], [$T$], [$T$], [Premessa $p$ falsa (non è modello)],
  [$T$], [$F$], [$F$], [$F$], [Premessa $p arrow.r.double q$ falsa (non è modello)],
  [$T$], [$T$], [$T$], [*$T$*], [Premesse entrambe $T$ $arrow.r$ $q$ è *$T$* (Verificato! $checkmark$)]
)
]
*Giustificazione:* L'unica interpretazione che soddisfa sia $p$ che $p arrow.r.double q$ è la quarta riga ($p=T, q=T$). In questa riga anche la conclusione $q$ vale $T$. Dunque $cal(P) models q$.

=== Esempio 2: La Regola di Risoluzione #slidebadge("23")

Dimostriamo che se $cal(P) = {p or r, q or not r}$, allora la conclusione $p or q$ è conseguenza logica: ${p or r, q or not r} models p or q$.

#align(center)[
#table(
  columns: (0.8fr, 0.8fr, 0.8fr, 1.2fr, 1.2fr, 1.2fr, 2.2fr),
  align: center,
  [$p$], [$q$], [$r$], [$p or r$], [$q or not r$], [$p or q$], [Verifica premesse / conclusione],
  [$F$], [$F$], [$F$], [$F$], [$T$], [$F$], [Prima premessa falsa],
  [$F$], [$F$], [$T$], [$T$], [$F$], [$F$], [Seconda premessa falsa],
  [$F$], [$T$], [$F$], [$F$], [$T$], [$T$], [Prima premessa falsa],
  [$F$], [$T$], [$T$], [$T$], [$T$], [*$T$*], [Entrambe vere $arrow.r$ $p or q = T$ ($checkmark$)],
  [$T$], [$F$], [$F$], [$T$], [$T$], [*$T$*], [Entrambe vere $arrow.r$ $p or q = T$ ($checkmark$)],
  [$T$], [$F$], [$T$], [$T$], [$F$], [$T$], [Seconda premessa falsa],
  [$T$], [$T$], [$F$], [$T$], [$T$], [*$T$*], [Entrambe vere $arrow.r$ $p or q = T$ ($checkmark$)],
  [$T$], [$T$], [$T$], [$T$], [$T$], [*$T$*], [Entrambe vere $arrow.r$ $p or q = T$ ($checkmark$)]
)
]
*Giustificazione:* Le interpretazioni in cui entrambe le premesse sono vere sono quattro: $(F, T, T), (T, F, F), (T, T, F), (T, T, T)$. In ciascuna di queste quattro righe la conclusione $p or q$ è invariabilmente *Vera* ($T$). La conseguenza logica è pienamente verificata.

== 1.9 Forme Normali: CNF e DNF #slidebadge("24–30")

*In parole semplici:*
In informatica, per permettere a un algoritmo o a un software di verificare formule logiche complesse (come nei solutori SAT, nei dimostratori automatici di teoremi o nell'ottimizzazione di circuiti), è indispensabile standardizzare le formule in una struttura uniforme e canonica.

#defbox("Definizione di CNF e DNF [Slide 24]", [
  Un *letterale* è una variabile proposizionale ($p$) o la sua negazione ($not p$).
  - *Forma Normale Congiuntiva (CNF - Conjunctive Normal Form):*
    Una formula è in CNF se è scritta come *congiunzione di disgiunzioni* di letterali:
    $ (C_1) and (C_2) and dots and (C_k) quad upright("dove ogni clausola ") C_i = (l_(i, 1) or l_(i, 2) or dots or l_(i, m)) $
    *Esempio delle slide:* $(p or q) and (not p or not r or s)$
  - *Forma Normale Disgiuntiva (DNF - Disjunctive Normal Form):*
    Una formula è in DNF se è scritta come *disgiunzione di congiunzioni* di letterali:
    $ (D_1) or (D_2) or dots or (D_k) quad upright("dove ogni termine ") D_i = (l_(i, 1) and l_(i, 2) and dots and l_(i, m)) $
    *Esempio delle slide:* $(p and q) or (not p and not r and s)$
])

=== L'Algoritmo Generale di Trasformazione in Forma Normale #slidebadge("25–27")

Qualunque formula proposizionale $P$ può essere convertita meccanicamente in una forma normale equivalente attraverso un procedimento algoritmico deterministico suddiviso in fasi:

#defbox("Le Fasi dell'Algoritmo di Trasformazione [Slide 25–27]", [
  - *Fase 1 (Eliminazione doppie implicazioni):*
    Sostituire ogni coimplicazione $p arrow.l.r.double q$ con $(p arrow.r.double q) and (q arrow.r.double p)$.
  - *Fase 2 (Eliminazione implicazioni):*
    Sostituire ogni implicazione $p arrow.r.double q$ con $(not p or q)$.
  - *Fase 3 (Spinta delle negazioni a ridosso delle variabili - Forma Normale Negativa, NNF):*
    Applicare iterativamente le leggi di De Morgan e la doppia negazione:
    $not (A or B) arrow.r (not A and not B), quad not (A and B) arrow.r (not A or not B), quad not (not A) arrow.r A$
    *Esempio [Slide 25]:* $not (not p or not r or s) arrow.r (not (not p) and not (not r) and not s) arrow.r (p and r and not s)$.
  - *Fase 4-a (Costruzione della CNF):*
    Distribuire la disgiunzione $or$ sulla congiunzione $and$ ed eliminare le tautologie (clausole contenenti $x or not x$).
  - *Fase 4-b (Costruzione della DNF):*
    Distribuire la congiunzione $and$ sulla disgiunzione $or$ ed eliminare i disgiunti insoddisfacibili (termini contenenti $x and not x$) e le ripetizioni.
])

=== Esempi Passo-Passo delle Fasi 4-a e 4-b #slidebadge("26–27")

#eserciziobox("Esempio Fase 4-a: Da DNF a CNF con Eliminazione Tautologie [Slide 26]", [
  Trasformiamo la formula in DNF $(p and q) or (not p and not r and s)$ in CNF:
  + Distribuiamo la prima congiunzione sul termine disgiuntivo:
    $ (p or (not p and not r and s)) and (q or (not p and not r and s)) $
  + Distribuiamo le disgiunzioni interne sulle congiunzioni:
    $ (p or not p) and (p or not r) and (p or s) and (q or not p) and (q or not r) and (q or s) $
  + Notiamo che $(p or not p) equiv T$ (tautologia). Poiché in una congiunzione $T and X equiv X$, eliminiamo la clausola tautologica:
    $ (p or not r) and (p or s) and (q or not p) and (q or not r) and (q or s) $
  Questa è la CNF finale cercata.
])

#eserciziobox("Esempio Fase 4-b: Da CNF a DNF con Eliminazione Contraddizioni [Slide 27]", [
  Trasformiamo la formula in CNF $(p or q) and (not p or not r)$ in DNF:
  + Distribuiamo sistematicamente ciascun termine:
    $ (p and not p) or (p and not r) or (q and not p) or (q and not r) $
  + Riconosciamo che $(p and not p) equiv F$ (contraddizione logica). Poiché in una disgiunzione $F or X equiv X$, eliminiamo il termine nullo:
    $ (p and not r) or (q and not p) or (q and not r) $
  Questa è la DNF finale equivalente.
])

=== Esercizio Dettagliato delle Slide: $p arrow.r.double (q and (r or s))$ #slidebadge("28–29")

#eserciziobox("Esercizio Svolto: Conversione in CNF [Slide 28]", [
  Trasformare in CNF la formula: $Phi = p arrow.r.double (q and (r or s))$
  + *Eliminazione dell'implicazione:*
    $ not p or (q and (r or s)) $
  + *Distribuzione di $or$ su $and$:*
    $ (not p or q) and (not p or (r or s)) equiv (not p or q) and (not p or r or s) $
    La formula è già in CNF (congiunzione di due clausole).
  + *Verifica con Tavola di Verità (per il caso $p=T$):*
    Notiamo che se $p=F$, $not p = T$, quindi sia la premessa sia la congiunzione sono banalmente vere ($T$). Verifichiamo quindi gli 8 casi rimanenti con $p = T$:
    #align(center)[
    #table(
      columns: (1fr, 1fr, 1fr, 2fr, 2.5fr),
      align: center,
      [$q$], [$r$], [$s$], [$p arrow.r.double (q and (r or s))$], [$(not p or q) and (not p or r or s)$],
      [$F$], [$F$], [$F$], [$F$], [$F$],
      [$F$], [$F$], [$T$], [$F$], [$F$],
      [$F$], [$T$], [$F$], [$F$], [$F$],
      [$F$], [$T$], [$T$], [$F$], [$F$],
      [$T$], [$F$], [$F$], [$F$], [$F$],
      [$T$], [$F$], [$T$], [*$T$*], [*$T$*],
      [$T$], [$T$], [$F$], [*$T$*], [*$T$*],
      [$T$], [$T$], [$T$], [*$T$*], [*$T$*]
    )
    ]
    Le colonne coincidono perfettamente.
])

#eserciziobox("Esercizio Svolto: Conversione in DNF [Slide 29]", [
  Trasformare in DNF la medesima formula: $Phi = p arrow.r.double (q and (r or s))$
  + *Eliminazione dell'implicazione:* $not p or (q and (r or s))$
  + *Distribuzione interna di $and$ su $or$:* $q and (r or s) equiv (q and r) or (q and s)$
  + *Sostituzione:*
    $ not p or (q and r) or (q and s) $
    La formula è già in DNF (disgiunzione di 3 congiunzioni elementari).
  + *Verifica con Tavola di Verità (con $p=T$):*
    #align(center)[
    #table(
      columns: (1fr, 1fr, 1fr, 2fr, 2.5fr),
      align: center,
      [$q$], [$r$], [$s$], [$p arrow.r.double (q and (r or s))$], [$not p or (q and r) or (q and s)$],
      [$F$], [$F$], [$F$], [$F$], [$F$],
      [$F$], [$F$], [$T$], [$F$], [$F$],
      [$F$], [$T$], [$F$], [$F$], [$F$],
      [$F$], [$T$], [$T$], [$F$], [$F$],
      [$T$], [$F$], [$F$], [$F$], [$F$],
      [$T$], [$F$], [$T$], [*$T$*], [*$T$*],
      [$T$], [$T$], [$F$], [*$T$*], [*$T$*],
      [$T$], [$T$], [$T$], [*$T$*], [*$T$*]
    )
    ]
    L'equivalenza semantica è rigorosamente verificata.
])

=== Esercizi Completi sulle Forme Normali #slidebadge("30")

#eserciziobox("Esercizio 4 Formule in CNF e DNF [Slide 30]", [
  Trasformare ciascuna delle seguenti 4 formule in CNF e in DNF:
  + $not (p arrow.r.double (q and (r or s)))$
  + $(q and (r or s)) arrow.r.double p$
  + $p and (q or (s and (not p or not q)))$
  + $((p or not q or r) and s) or t$
])

*Soluzione Esercizio 1:* $Psi_1 = not (p arrow.r.double (q and (r or s)))$
- *Passo 1:* Eliminiamo l'implicazione interna: $not (not p or (q and (r or s)))$
- *Passo 2 (De Morgan):* $not (not p) and not (q and (r or s)) equiv p and (not q or not (r or s)) equiv p and (not q or (not r and not s))$
- *Per la CNF:* Distribuiamo la disgiunzione interna:
  $ p and (not q or not r) and (not q or not s) $
  Questa è la *CNF*.
- *Per la DNF:* Distribuiamo la congiunzione $p$:
  $ (p and not q) or (p and not r and not s) $
  Questa è la *DNF*.

*Soluzione Esercizio 2:* $Psi_2 = (q and (r or s)) arrow.r.double p$
- *Passo 1 (Eliminazione implicazione):* $not (q and (r or s)) or p$
- *Passo 2 (De Morgan):* $(not q or not (r or s)) or p equiv not q or (not r and not s) or p$
- *Per la DNF:* La formula è già quasi in DNF; raccogliendo i termini:
  $ not q or p or (not r and not s) $
  Questa è la *DNF*.
- *Per la CNF:* Distribuiamo la disgiunzione su $(not r and not s)$:
  $ (not q or p or not r) and (not q or p or not s) $
  Questa è la *CNF*.

*Soluzione Esercizio 3:* $Psi_3 = p and (q or (s and (not p or not q)))$
- Distribuiamo all'interno: $s and (not p or not q) equiv (s and not p) or (s and not q)$.
- Quindi $Psi_3 = p and [q or (s and not p) or (s and not q)]$.
- Distribuendo $p$ su ciascun addendo:
  $ (p and q) or (p and not p and s) or (p and s and not q) $
- Poiché $p and not p and s equiv F$, lo eliminiamo ottenendo la *DNF*:
  $ (p and q) or (p and not q and s) $
  Possiamo raccogliere $p and (q or (not q and s)) equiv p and (q or s)$.
- Da questa espressione semplificata, la *CNF* è banalmente:
  $ p and (q or s) $
  Mentre la *DNF* semplificata è:
  $ (p and q) or (p and s) $

*Soluzione Esercizio 4:* $Psi_4 = ((p or not q or r) and s) or t$
- *Per la CNF:* Distribuiamo direttamente $t$ sui due congiunti:
  $ (p or not q or r or t) and (s or t) $
  Questa è la *CNF*.
- *Per la DNF:* Distribuiamo $s$ sulla clausola ternaria e poi aggiungiamo $t$:
  $ (p and s) or (not q and s) or (r and s) or t $
  Questa è la *DNF*.

#riepilogo([
  - La logica proposizionale si occupa di affermazioni dichiarative dotate di bivalenza (Vero o Falso).
  - La sintassi regola la corretta scrittura delle formule (WFF); la semantica stabilisce la loro veridicità tramite interpretazioni $I : cal(P) arrow.r {0, 1}$.
  - Una formula è valida (tautologia) se è sempre vera; è insoddisfacibile se è sempre falsa; è valida sse la sua negazione è insoddisfacibile.
  - La conseguenza logica $cal(P) models P$ garantisce che se tutte le premesse sono vere, anche la conclusione è necessariamente vera.
  - Ogni formula proposizionale può essere trasformata deterministicamente in forma normale congiuntiva (CNF) o disgiuntiva (DNF) mediante eliminazione delle implicazioni, leggi di De Morgan e proprietà distributive.
])
