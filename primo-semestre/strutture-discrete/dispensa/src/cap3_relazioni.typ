// cap3_relazioni.typ - Capitolo 3: Relazioni e Funzioni (Slide 92–119)
#import "template.typ": *

= Capitolo 3: Relazioni e Funzioni #slidebadge("92–119")

== 3.1 Relazioni Binarie e Funzioni #slidebadge("92–96")

*In parole semplici:*
Una relazione descrive un legame o una proprietà che sussiste tra coppie di elementi (es. "essere fratello di", "essere minore di", "vivere nella stessa città"). Una funzione è un tipo speciale e rigidissimo di relazione: a ciascun elemento di partenza deve associare uno e un solo elemento di arrivo (come il codice fiscale per ogni cittadino).

#defbox("Definizione di Relazione Binaria e Grafico [Slide 93]", [
  Sia $U$ un insieme non vuoto. Con il termine *relazione (binaria)* su $U$ indichiamo un predicato a 2 variabili definito sugli elementi del prodotto cartesiano $U times U$, ovvero un sottoinsieme:
  $ R subset.eq U times U $
  - *Grafico della relazione:* L'insieme di tutte le coppie per cui la relazione è verificata viene detto grafico di $R$:
    $ brace.l (x, y) : (x, y) in U times U upright(" e ") R(x, y) brace.r $
  - *Notazioni equivalenti:* Scriveremo indifferentemente:
    $ R(x, y) quad arrow.l.r.double quad (x, y) in R $
  - *Relazione tra due insiemi distinti:* Dati due insiemi $A$ e $B$, una relazione da $A$ a $B$ è un qualunque sottoinsieme $R subset.eq A times B$:
    $ brace.l (x, y) : (x, y) in A times B upright(" e ") R(x, y) brace.r $
])

=== Definizione di Funzione (Applicazione) #slidebadge("94")

#defbox("Definizione Formale di Funzione [Slide 94]", [
  Una relazione $f subset.eq A times B$ si dice *funzione* (o *applicazione*) da $A$ (detto *dominio*) a $B$ (detto *codominio*), e si indica con:
  $ f : A arrow.r B $
  se e solo se *per ogni elemento $x in A$ esiste uno ed uno solo elemento $y in B$ tale che $(x, y) in f$*:
  $ (forall x in A)(exists! y in B) quad paren((x, y) in f) $
  Tale unico elemento $y$ si indica con il simbolo $f(x)$ e si definisce *valore assunto dalla funzione $f$ in $x$* (o *immagine di $x$ mediante $f$*).
])

#warnbox("Attenzione ai trabocchetti: Le due condizioni di esistenza e unicità!", [
  Perché una relazione sia una funzione valida:
  + *Totalità (Esistenza):* Nessun elemento del dominio $A$ può "rimanere senza freccia" (a tutti deve essere assegnato un valore in $B$).
  + *Unicità (Determinatezza):* Da nessun elemento del dominio possono partire due o più frecce distinte verso elementi diversi del codominio.
])

=== Funzioni Particolari #slidebadge("95")

#defbox("Applicazione Identica e Proiezioni Canoniche [Slide 95]", [
  - *Applicazione Identica (Identità):* Dato un qualunque insieme $A$, la funzione $I_A : A arrow.r A$ definita da:
    $ forall x in A, quad I_A (x) = x $
    si dice *applicazione identica di $A$* (o semplicemente identità su $A$).
  - *Proiezioni Canoniche:* Dati due insiemi qualunque $A$ e $B$:
    - La funzione $pi_A : A times B arrow.r A$ tale che per ogni $(x, y) in A times B$ si ha:
      $ pi_A (x, y) = x quad upright("(Proiezione canonica su A)") $
    - La funzione $pi_B : A times B arrow.r B$ tale che per ogni $(x, y) in A times B$ si ha:
      $ pi_B (x, y) = y quad upright("(Proiezione canonica su B)") $
])

=== Immagine di un Sottoinsieme e Funzioni Costanti #slidebadge("96")

#defbox("Immagine e Funzione Costante [Slide 96]", [
  Data un'applicazione $f : A arrow.r B$ e dato un sottoinsieme $X subset.eq A$:
  - Si dice *immagine di $X$*, indicata con $f(X)$, il sottoinsieme del codominio $B$ costituito dagli elementi che provengono da qualche elemento di $X$:
    $ f(X) = brace.l y in B : (exists x in X)(f(x) = y) brace.r $
  - In particolare, l'insieme $f(A)$ viene detto *immagine dell'applicazione $f$* (o $upright("Im")(f)$).
  - *Funzione Costante:* Se l'immagine dell'intera applicazione $f(A)$ è un insieme costituito da *un solo elemento*, allora $f$ è detta funzione costante, ovvero:
    $ |f(A)| = 1 quad arrow.l.r.double quad (forall x, y in A)(f(x) = f(y)) $
])

== 3.2 Proprietà delle Funzioni e Cardinalità #slidebadge("97–102")

*In parole semplici:*
Una funzione può raggiungere tutti i bersagli possibili (surgettiva), evitare collisioni colpendo bersagli sempre diversi per partenze diverse (iniettiva), oppure fare entrambe le cose (biiettiva), creando un accoppiamento perfetto 1-a-1 tra due mondi.

=== Funzione Surgettiva #slidebadge("97")

#defbox("Definizione di Funzione Surgettiva [Slide 97]", [
  Data un'applicazione $f : A arrow.r B$, essa si dice *surgettiva* (o *suriettiva*) se l'immagine dell'applicazione coincide con l'intero codominio $B$:
  $ f(A) = B quad arrow.l.r.double quad (forall y in B)(exists x in A)(f(x) = y) $
  In parole povere: ogni elemento del codominio viene "colpito" da almeno un elemento del dominio.
])

*Esempi delle slide [Slide 97]:*
- L'applicazione identica $I_A : A arrow.r A$ è banalmente surgettiva su qualunque insieme.
- Le proiezioni canoniche $pi_A : A times B arrow.r A$ e $pi_B : A times B arrow.r B$ su un prodotto cartesiano di insiemi non vuoti sono entrambe surgettive.

=== Funzione Iniettiva #slidebadge("98")

#defbox("Definizione di Funzione Iniettiva [Slide 98]", [
  Data un'applicazione $f : A arrow.r B$, essa si dice *iniettiva* se mappa elementi distinti del dominio in elementi distinti del codominio:
  $ (forall x, y in A)(x != y arrow.r.double f(x) != f(y)) $
  o, equivalentemente per contrapposizione logica:
  $ (forall x, y in A)(f(x) = f(y) arrow.r.double x = y) $
])

*Esempi delle slide [Slide 98]:*
- L'applicazione identica $I_A : A arrow.r A$ è iniettiva.
- La *funzione successore* sui numeri naturali $f : NN arrow.r NN$ definita da $f(n) = n + 1$ è iniettiva (infatti se $n_1 + 1 = n_2 + 1 arrow.r.double n_1 = n_2$). Tuttavia non è surgettiva, poiché lo $0$ non è successore di alcun naturale.

=== Funzione Biiettiva (Corrispondenza Biunivoca) #slidebadge("99")

#defbox("Definizione di Funzione Biiettiva [Slide 99]", [
  Un'applicazione $f : A arrow.r B$ si dice *biiettiva* (o *biettiva*, o *corrispondenza biunivoca*) se è *contemporaneamente iniettiva e surgettiva*.
  In tal caso, a ciascun elemento di $A$ corrisponde un unico elemento di $B$, e reciprocamente ogni elemento di $B$ proviene da un unico elemento di $A$.
])

*Esempi delle slide [Slide 99]:*
- L'identità $I_A$.
- La funzione $f : NN arrow.r 2 NN$ (dove $2 NN$ è l'insieme dei naturali pari) definita da $f(n) = 2 n$, che associa a ogni numero naturale il suo doppio. È iniettiva ($2 n_1 = 2 n_2 arrow.r.double n_1 = n_2$) e surgettiva (ogni numero pari $2 k$ è immagine di $k$).

=== Studio di una Funzione al Variare di Dominio e Codominio #slidebadge("100")

Siano $RR$ l'insieme dei numeri reali e $RR^+$ l'insieme dei numeri reali strettamente positivi (o non negativi). Consideriamo l'operazione di elevamento al quadrato: $x arrow.r.bar x^2$. Le proprietà della funzione cambiano radicalmente a seconda di come scegliamo dominio e codominio:

#align(center)[
#table(
  columns: (1.5fr, 2.5fr, 3fr),
  align: (center, center, left),
  [Definizione $f$], [Classificazione [Slide 100]], [Motivazione Matematica],
  [$f : RR arrow.r RR$], [*Né iniettiva né surgettiva*], [Non iniettiva: $f(-2) = f(2) = 4$. Non surgettiva: $-1$ non ha radice reale.],
  [$f : RR^+ arrow.r RR$], [*Iniettiva, NON surgettiva*], [Iniettiva: numeri positivi distinti hanno quadrati diversi. Non raggiunge i negativi.],
  [$f : RR arrow.r RR^+$], [*Surgettiva, NON iniettiva*], [Surgettiva: ogni reale $y >= 0$ ha controimmagine $sqrt(y)$. Ma $f(-x) = f(x)$.],
  [$f : RR^+ arrow.r RR^+$], [*Biiettiva* (Biunivoca)], [Iniettiva e surgettiva: è invertibile con inversa $f^(-1)(y) = sqrt(y)$.]
)
]

=== Cardinalità Formale di un Insieme Mediante Biiezioni #slidebadge("101")

#defbox("La Nozione di Numero e Conteggio [Slide 101]", [
  La nozione di biiezione sta alla base stessa del concetto di numero: *contare significa stabilire una corrispondenza biunivoca tra un insieme di oggetti ed un insieme campione prefissato*.
  Fissato un numero intero naturale $n >= 0$, definiamo l'insieme campione dei primi $n$ naturali:
  $ I_n = brace.l 0, 1, 2, dots, n - 1 brace.r quad (upright("con ") I_0 = emptyset) $
  - Un insieme $X$ si dice *finito* se esiste un $n in NN$ tale che $X$ possa essere messo in corrispondenza biunivoca con $I_n$.
  - In questo caso si dice che $X$ ha *numero cardinale* $n$, e si scrive $c(X) = n$ oppure $|X| = n$.
  - Se non esiste alcun numero naturale $n$ per cui ciò sia possibile, l'insieme $X$ si dice *infinito*.
])

=== Teorema Fondamentale sulle Funzioni Iniettive e Cardinalità #slidebadge("102")

#thmbox("Teorema di Confronto delle Cardinalità [Slide 102]", [
  Se $A$ e $B$ sono due insiemi finiti ed esiste una funzione iniettiva $f : A arrow.r B$, allora la cardinalità di $A$ è minore o uguale alla cardinalità di $B$:
  $ |A| <= |B| $
  
  *Dimostrazione [Slide 102]:*
  + Consideriamo l'immagine $f(A) subset.eq B$.
  + Per definizione di sottoinsieme, la cardinalità di una parte non può superare quella dell'intero insieme: $|f(A)| <= |B|$.
  + D'altra parte, poiché per ipotesi la funzione $f$ è iniettiva, ogni elemento dell'immagine $y in f(A)$ è l'immagine di *uno ed un solo* elemento $x in A$ ($f(x_1) = f(x_2) arrow.r.double x_1 = x_2$).
  + Di conseguenza, nell'immagine $f(A)$ ci sono tanti elementi distinti quanti ce ne sono in $A$, ovvero $|f(A)| = |A|$.
  + Unendo i due passaggi: $|A| = |f(A)| <= |B|$.
])

== 3.3 Relazioni di Equivalenza e Insieme Quoziente #slidebadge("103–107")

*In parole semplici:*
Una relazione di equivalenza raggruppa gli elementi che si "assomigliano" rispetto a un certo criterio (es. avere la stessa età, lo stesso cognome o lo stesso resto nella divisione per 5), suddividendo l'intero universo in gruppi isolati detti classi di equivalenza.

#defbox("Le Tre Proprietà Fondamentali delle Relazioni Binarie [Slide 103]", [
  Sia dato un insieme $U$. Una relazione binaria $R subset.eq U times U$ si dice:
  + *Riflessiva:* se ogni elemento è in relazione con se stesso:
    $ (forall x in U) quad R(x, x) $
  + *Simmetrica:* se per ogni coppia, l'ordine di relazione è invertibile:
    $ (forall x, y in U) quad (R(x, y) arrow.r.double R(y, x)) $
  + *Transitiva:* se la relazione si trasmette attraverso un elemento intermedio:
    $ (forall x, y, z in U) quad (R(x, y) and R(y, z) arrow.r.double R(x, z)) $
  - *Relazione di Equivalenza:* Una relazione che sia contemporaneamente *riflessiva, simmetrica e transitiva* si dice *relazione di equivalenza*. Notazione standard: $x approx y$.
])

=== Classi di Equivalenza #slidebadge("104")

#defbox("Definizione di Classe di Equivalenza [Slide 104]", [
  Data una relazione di equivalenza $approx$ su un insieme $U$ e preso un elemento $x in U$, indichiamo con $[x]$ l'insieme di tutti gli elementi di $U$ equivalenti ad $x$:
  $ [x] = brace.l y in U : x approx y brace.r $
  L'insieme $[x]$ si dice *classe di equivalenza di $x$*, e l'elemento $x$ si dice *rappresentante* della classe.
])

=== Teorema Fondamentale delle Classi di Equivalenza #slidebadge("105")

#thmbox("Teorema: Le Classi o Coincidono o sono Disgiunte [Slide 105]", [
  Due classi di equivalenza $[x]$ e $[z]$ *o sono completamente disgiunte oppure coincidono esattamente*:
  $ [x] inter [z] != emptyset quad arrow.l.r.double quad [x] = [z] $
  
  *Dimostrazione [Slide 105]:*
  + Siano $[x]$ e $[z]$ due classi di equivalenza e supponiamo che esse abbiano un elemento $w$ in comune: $w in [x] inter [z]$.
  + Pertanto, per definizione di classe, si ha $w approx x$ e $w approx z$.
  + Per la proprietà simmetrica: $x approx w$.
  + Applicando la proprietà transitiva a $x approx w$ e $w approx z$, otteniamo che:
    $ x approx z $
  + Dimostriamo ora la prima inclusione ($[x] subset.eq [z]$):
    Sia $y in [x]$, cioè $y approx x$.
    Poiché $y approx x$ e $x approx z$, per la proprietà transitiva segue che $y approx z$, cioè $y in [z]$. Dunque $[x] subset.eq [z]$.
  + Dimostriamo l'inclusione opposta ($[z] subset.eq [x]$):
    In modo del tutto analogo, da $x approx z$ per simmetria segue $z approx x$. Se $y in [z]$, allora $y approx z$ e $z approx x arrow.r.double y approx x$, cioè $y in [x]$. Dunque $[z] subset.eq [x]$.
  + Per doppia inclusione, $[x] = [z]$.
])

=== L'Insieme Quoziente come Partizione #slidebadge("106")

#thmbox("Teorema: L'Insieme Quoziente è una Partizione [Slide 106]", [
  Data una relazione di equivalenza $R$ su $U$, la famiglia di insiemi formata da tutte le classi di equivalenza distinte:
  $ U / R = brace.l [x] : x in U brace.r $
  costituisce una *partizione legittima* dell'insieme $U$, detta *Insieme Quoziente* di $U$ rispetto a $R$.
  
  *Verifica degli assiomi di partizione [Slide 106]:*
  + *Non vuote:* Poiché per la proprietà riflessiva $x in [x]$, ogni classe $[x]$ contiene almeno se stesso, dunque $[x] != emptyset$.
  + *Copertura totale:* Poiché ogni $x in U$ appartiene alla propria classe $[x]$, l'unione di tutte le classi copre interamente $U$: $union.big_(X in U/R) X = U$.
  + *Disgiunzione:* Due classi distinte non possono sovrapporsi, altrimenti per il teorema precedente coinciderebbero: se $[x] != [z]$, allora $[x] inter [z] = emptyset$.
])

=== Corrispondenza Biunivoca e Proiezione Canonica sul Quoziente #slidebadge("107")

#thmbox("Teorema di Corrispondenza Partizioni-Equivalenze [Slide 107]", [
  Esiste un legame biunivoco perfetto tra relazioni di equivalenza e partizioni di un insieme:
  + Ogni relazione di equivalenza $R$ determina una partizione $U / R$.
  + *Reciprocamente*, data una qualsiasi partizione $cal(F)$ di un insieme $U$, resta individuata in modo unico una relazione di equivalenza $R$ tale che $cal(F) = U / R$, definita ponendo:
    $ x approx y quad arrow.l.r.double quad x upright(" e ") y upright(" appartengono al medesimo blocco della partizione ") cal(F) $
  - *Proiezione Canonica sul Quoziente:* La funzione:
    $ pi : U arrow.r U / R quad upright("definita da") quad pi(x) = [x] $
    che associa a ogni elemento la sua classe di appartenenza è una funzione *sempre surgettiva*, detta *proiezione canonica sul quoziente*.
])

== 3.4 Relazioni d'Ordine, Poset e Strutture Ordinate #slidebadge("108–113")

*In parole semplici:*
Una relazione d'ordine stabilisce una gerarchia tra gli elementi (chi viene prima e chi viene dopo, come la classifica di una gara o l'inclusione tra cartelle nel computer), impedendo che due elementi diversi possano essere contemporaneamente l'uno prima dell'altro.

#defbox("Relazione di Pre-Ordine [Slide 108]", [
  Si dice *preordinamento* (o *preordine*) una relazione binaria su un insieme $U$ che gode delle proprietà *riflessiva* e *transitiva*.
  - *Attenzione:* Non essendo più richiesta la proprietà simmetrica, se sussiste $R(x, y)$ non è affatto detto che sussista $R(y, x)$.
  - *Esempi delle slide:*
    + Ogni relazione di equivalenza è un pre-ordine.
    - La relazione $x <= y$ nell'ambito dei numeri interi, razionali o reali è un pre-ordine.
    - La relazione di inclusione $X subset.eq Y$ tra i sottoinsiemi dell'insieme delle parti $cal(P)(U)$ è un pre-ordine.
])

=== Proprietà Antisimmetrica e Relazione d'Ordine #slidebadge("109")

#defbox("Antisimmetria e Ordinamento [Slide 109]", [
  - *Proprietà Antisimmetrica:* Una relazione binaria $R$ su $U$ si dice *antisimmetrica* se:
    $ (forall x, y in U) quad paren(R(x, y) and R(y, x) arrow.r.double x = y) $
    In altre parole: è impossibile che valgano contemporaneamente $R(x, y)$ e $R(y, x)$ a meno che gli elementi non siano identici ($x = y$).
  - *Relazione d'Ordine (Ordinamento):* Si dice *ordinamento* un preordinamento che gode anche della proprietà antisimmetrica. Pertanto un ordinamento è una relazione che è:
    $ upright("1. Riflessiva") quad + quad upright("2. Antisimmetrica") quad + quad upright("3. Transitiva") $
])

#defbox("Insiemi Ordinati e Ordine Stretto [Slide 110]", [
  - Un insieme $U$ su cui è definita una relazione d'ordine si dice *insieme ordinato* (o *poset*, _Partially Ordered Set_). Notazione standard: $(U, <=)$.
  - *Ordine Stretto ($<$):* Dato un ordinamento $<=$ su $U$, si definisce la relazione d'ordine stretto:
    $ x < y quad arrow.l.r.double quad x <= y quad upright("e") quad x != y $
  - *Ordinamento Subordinato:* Qualsiasi sottoinsieme $T subset.eq U$ eredita naturalmente l'ordinamento ristretto agli elementi di $T$.
])

=== Massimi e Massimali, Minimi e Minimali #slidebadge("111–112")

#defbox("Definizioni Formali di Estremi [Slide 111]", [
  Sia $(U, <=)$ un insieme ordinato e sia $M, m in U$:
  - *Massimo:* $M$ si dice *massimo* se *supera o eguaglia ogni altro elemento*:
    $ (forall x in U)(x <= M) $
  - *Massimale:* $M$ si dice *massimale* se *non vi è alcun elemento che lo superi*:
    $ cancel(exists) x in U upright(" tale che ") M < x quad arrow.l.r.double quad (forall x in U)(M <= x arrow.r.double x = M) $
  - *Minimo:* $m$ si dice *minimo* se *è minore o uguale ad ogni altro elemento*:
    $ (forall x in U)(m <= x) $
  - *Minimale:* $m$ si dice *minimale* se *non vi è alcun elemento ad esso inferiore*:
    $ cancel(exists) x in U upright(" tale che ") x < m quad arrow.l.r.double quad (forall x in U)(x <= m arrow.r.double x = m) $
])

#warnbox("Differenza Cruciale tra Massimo e Massimale [Slide 112]", [
  + *Implicazione:* Ogni elemento che sia massimo (o minimo) è anche massimale (o minimale), ma *non viceversa*!
  + *Unicità vs Molteplicità:*
    - Un insieme ordinato può avere *al più un solo massimo* (e un solo minimo).
    - Un insieme ordinato può avere *molteplici elementi massimali distinti* (e molteplici minimali)!
  + *Confrontabilità:* Due elementi $x, y in U$ si dicono *confrontabili* se vale $x <= y$ oppure $y <= x$. In un ordine parziale possono esistere elementi tra loro del tutto inconfrontabili.
])

*Esempi delle slide [Slide 112]:*
- Sia $U$ un insieme con almeno 2 elementi. La relazione di inclusione $X subset.eq Y$ su $cal(P)(U)$ è un ordinamento parziale. Esistono sottoinsiemi non confrontabili: ad esempio $\{1\}$ e $\{2\}$ non soddisfano né $\{1\} subset.eq \{2\}$ né $\{2\} subset.eq \{1\}$.
- La relazione $<=$ sui numeri reali $RR$ è un ordinamento in cui *tutti gli elementi sono confrontabili*.

=== Insiemi Totalmente Ordinati (Lineari) #slidebadge("113")

#defbox("Ordinamento Totale vs Parziale [Slide 113]", [
  Un ordinamento $<=$ su $U$ si dice *totale* (o *lineare*) se per ogni coppia di elementi $x, y in U$ si ha che $x$ e $y$ sono confrontabili:
  $ (forall x, y in U)(x <= y upright(" oppure ") y <= x) $
  Se esistono coppie di elementi non confrontabili, l'ordinamento si dice *parziale*.
])

== 3.5 Strutture Dati per Insiemi Finiti di Interi #slidebadge("114–117")

*In parole semplici:*
Come memorizziamo un insieme dentro la memoria RAM di un calcolatore? A seconda che ci interessi risparmiare memoria o fare verifiche istantanee in tempo $O(1)$, la scelta della struttura dati fa la differenza tra un algoritmo velocissimo e uno lento.

#defbox("Il Problema della Rappresentazione [Slide 114]", [
  Sia $A subset.eq NN$ un insieme finito non vuoto di cardinalità $|A| = n$. Poiché gli elementi sono interi finiti, possiamo assumere che $A subset.eq I_m$, dove:
  $ I_m = brace.l 0, 1, 2, dots, m - 1 brace.r $
  Le operazioni computazionali che un programma deve eseguire frequentemente su $A$ sono:
  + *Verifica di appartenenza:* determinare se un dato $x in A$.
  + *Operazioni booleane:* calcolare l'unione $A union B$ e l'intersezione $A inter B$.
  + *Relazioni:* verificare se $A subset.eq B$ oppure $A = B$.
])

=== Rappresentazione Binaria vs Rappresentazione Estesa #slidebadge("115")

#defbox("Le Due Strutture Dati Fondamentali [Slide 115]", [
  + *Rappresentazione Binaria (Bitset / Vettore Caratteristico):*
    È un array di bit $X$ di dimensione fissa $m$ (pari alla dimensione dell'universo $I_m$), in cui:
    $ X[i] = cases(1 quad upright("se ") i in A, 0 quad upright("se ") i in.not A) $
  + *Rappresentazione Estesa (Array di Interi o Lista Concatenata):*
    È un array o lista dinamica $Y$ contenente unicamente gli $n = |A|$ elementi effettivi di $A = \{x_0, x_1, dots, x_(n-1)\}$:
    $ Y[i] = x_i quad (forall 0 <= i <= n - 1) $
])

=== Analisi di Complessità Spazio-Temporale #slidebadge("116")

#align(center)[
#table(
  columns: (2fr, 2.5fr, 3fr),
  align: (left, center, center),
  [Operazione / Risorsa], [Rappresentazione Binaria], [Rappresentazione Estesa],
  [*Verifica Appartenenza* ($i in A$)], [*$O(1)$ (Tempo costante)*: accesso diretto all'indice `X[i]`], [*$O(n)$* se non ordinato (scansione);\
  *$O(log n)$* se ordinato (ricerca binaria)],
  [*Spazio Occupato in Memoria*], [Proporzionale all'universo: *$m$ celle*], [Proporzionale agli elementi: *$n = |A|$ celle*],
  [*Esempio Critico* ($A = \{3, 10, 99\}$)], [Richiede un array di *100 bit*!], [Richiede un array di sole *3 celle*!]
)
]

=== Corrispondenza Combinatoria con Stringhe di Bit #slidebadge("117")

Se $U = I_n = \{0, 1, dots, n-1\}$, la rappresentazione binaria di ogni sottoinsieme $A subset.eq U$ coincide con una sequenza univoca di $n$ bit.
Poiché ci sono $2^n$ possibili sequenze binarie di lunghezza $n$, ne deduciamo per una via computazionale indipendente che la cardinalità dell'insieme delle parti è esattamente:
$ |upright("pow")(U)| = 2^(|U|) $

== 3.6 Esercizi Completi su Relazioni #slidebadge("118–119")

=== Esercizio 1: Ereditarietà di Proprietà per Intersezione e Unione #slidebadge("118")

#eserciziobox("Verifica delle Proprietà su Intersezione e Unione [Slide 118]", [
  Siano $R$ ed $S$ due relazioni binarie su un insieme $U$. Analizzare se le proprietà di riflessività, simmetria e transitività si conservano per $R inter S$ e $R union S$. Dimostrare i casi affermativi e fornire controesempi per quelli negativi.
])

*Soluzione E1: Riflessività di $R inter S$ e $R union S$*
- *(E1.1) $R inter S$ è riflessiva?* *SÌ (Affermativo).*
  *Dimostrazione:* Sia $x in U$ generico. Poiché $R$ è riflessiva, $(x, x) in R$. Poiché $S$ è riflessiva, $(x, x) in S$. Dalla definizione di intersezione segue che $(x, x) in R inter S$. Quindi $R inter S$ è riflessiva.
- *(E1.2) $R union S$ è riflessiva?* *SÌ (Affermativo).*
  *Dimostrazione:* Sia $x in U$. Poiché $R$ è riflessiva, $(x, x) in R$. Per definizione di unione, $(x, x) in R union S$. Quindi $R union S$ è riflessiva.

*Soluzione E2: Simmetria di $R inter S$ e $R union S$*
- *(E2.1) $R inter S$ è simmetrica?* *SÌ (Affermativo).*
  *Dimostrazione:* Sia $(x, y) in R inter S$. Allora $(x, y) in R$ e $(x, y) in S$. Essendo $R$ simmetrica, $(y, x) in R$. Essendo $S$ simmetrica, $(y, x) in S$. Dunque $(y, x) in R inter S$.
- *(E2.2) $R union S$ è simmetrica?* *SÌ (Affermativo).*
  *Dimostrazione:* Sia $(x, y) in R union S$. Allora $(x, y) in R$ oppure $(x, y) in S$.
  - Se $(x, y) in R$: per simmetria di $R$, $(y, x) in R subset.eq R union S$.
  - Se $(x, y) in S$: per simmetria di $S$, $(y, x) in S subset.eq R union S$. In ogni caso $(y, x) in R union S$.

*Soluzione E3: Transitività di $R inter S$ e $R union S$*
- *(E3.1) $R inter S$ è transitiva?* *SÌ (Affermativo).*
  *Dimostrazione:* Siano $(x, y) in R inter S$ e $(y, z) in R inter S$.
  Allora $(x, y) in R$ e $(y, z) in R$; per transitività di $R$ segue $(x, z) in R$.
  Analogamente $(x, y) in S$ e $(y, z) in S$; per transitività di $S$ segue $(x, z) in S$.
  Dunque $(x, z) in R inter S$.
- *(E3.2) $R union S$ è transitiva?* *NO (Falso in generale).*
  *Controesempio:* Sia $U = \{1, 2, 3\}$.
  Definiamo le relazioni:
  $ R = brace.l (1, 2) brace.r quad upright("(transitiva)") $
  $ S = brace.l (2, 3) brace.r quad upright("(transitiva)") $
  L'unione è $R union S = \{(1, 2), (2, 3)\}$.
  In $R union S$ abbiamo $(1, 2)$ e $(2, 3)$, ma la coppia transitiva $(1, 3) in.not R union S$. Dunque l'unione di due relazioni transitive in generale *non è transitiva*.

=== Esercizio 2: Studio di Relazioni Specifiche #slidebadge("119")

#eserciziobox("Classificazione delle Relazioni E4–E7 [Slide 119]", [
  Per ciascuna delle seguenti relazioni, dimostrare se sono riflessive, simmetriche o transitive:
  - *E4:* $U = upright("cittadini italiani")$, $R(x, y) arrow.l.r.double x upright(" vive a meno di 10 km da ") y$.
  - *E5:* $U$ insieme finito, $cal(P)(U)$, $R(X, Y) arrow.l.r.double X upright(" e ") Y upright(" sono disgiunti ") (X inter Y = emptyset)$.
  - *E6:* $U$ insieme finito, $cal(P)(U)$, $R(X, Y) arrow.l.r.double X upright(" e ") Y upright(" hanno intersezione non vuota ") (X inter Y != emptyset)$.
  - *E7:* $U$ insieme finito, $cal(P)(U)$, $R(X, Y) arrow.l.r.double |X without Y| >= |Y without X|$.
])

*Soluzione Dettagliata:*
- *E4 (Distanza $< 10$ km):*
  - *Riflessiva?* *SÌ*, perché ogni persona vive a distanza 0 km da se stessa ($0 < 10$).
  - *Simmetrica?* *SÌ*, la distanza geometrica è simmetrica ($upright("dist")(x, y) = upright("dist")(y, x) < 10$).
  - *Transitiva?* *NO*. *Controesempio:* Siano tre cittadini posizionati lungo una retta: $x$ a km 0, $y$ a km 7, $z$ a km 14. Abbiamo $upright("dist")(x, y) = 7 < 10$ e $upright("dist")(y, z) = 7 < 10$, ma $upright("dist")(x, z) = 14 > 10$. La transitività decade.
- *E5 (Insiemi disgiunti: $X inter Y = emptyset$):*
  - *Riflessiva?* *NO*. Per qualsiasi $X != emptyset$, $X inter X = X != emptyset$. Solo $emptyset inter emptyset = emptyset$.
  - *Simmetrica?* *SÌ*, l'intersezione è commutativa ($X inter Y = emptyset arrow.l.r.double Y inter X = emptyset$).
  - *Transitiva?* *NO*. *Controesempio:* $X = \{1\}, Y = \{2\}, Z = \{1\}$. Si ha $X inter Y = emptyset$ e $Y inter Z = emptyset$, ma $X inter Z = \{1\} != emptyset$.
- *E6 (Intersezione non vuota: $X inter Y != emptyset$):*
  - *Riflessiva?* *NO*, poiché per $X = emptyset$ si ha $emptyset inter emptyset = emptyset$ (falso che sia non vuota).
  - *Simmetrica?* *SÌ*, per la commutatività dell'intersezione.
  - *Transitiva?* *NO*. *Controesempio:* $X = \{1, 2\}, Y = \{2, 3\}, Z = \{3, 4\}$. $X inter Y = \{2\} != emptyset$ e $Y inter Z = \{3\} != emptyset$, ma $X inter Z = emptyset$.
- *E7 ($|X without Y| >= |Y without X|$):*
  - *Riflessiva?* *SÌ*, poiché $|X without X| = |emptyset| = 0 >= 0$.
  - *Simmetrica?* *NO*. *Controesempio:* $X = \{1, 2\}, Y = \{1\}$. Abbiamo $X without Y = \{2\}$ ($|X without Y| = 1$) e $Y without X = emptyset$ ($|Y without X| = 0$). Vale $1 >= 0$, ma non viceversa ($0 >= 1$ è falso).
  - *Transitiva?* *SÌ*. Notiamo che per la formula della differenza: $|X without Y| = |X| - |X inter Y|$ e $|Y without X| = |Y| - |X inter Y|$.
    Pertanto la condizione $|X without Y| >= |Y without X|$ equivale esattamente a $|X| >= |Y|$.
    Poiché la disuguaglianza sui numeri naturali è transitiva ($|X| >= |Y| and |Y| >= |Z| arrow.r.double |X| >= |Z|$), la relazione è *transitiva*.

#riepilogo([
  - Una funzione $f: A arrow.r B$ associa ad ogni $x in A$ un unico $f(x) in B$. È iniettiva se non ci sono collisioni; surgettiva se copre $B$; biiettiva se entrambe.
  - Una relazione di equivalenza (riflessiva, simmetrica, transitiva) partiziona $U$ nell'insieme quoziente $U/R$.
  - Un ordinamento (riflessiva, antisimmetrica, transitiva) definisce un poset. Un massimo se esiste è unico e massimale; possono esistere più massimali.
  - Nella memorizzazione di insiemi, il bitset offre tempo $O(1)$ ma occupa spazio proporzionale all'universo $m$; l'array esteso occupa spazio proporzionale a $|A|$.
])
