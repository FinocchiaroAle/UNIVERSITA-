// cap2_insiemi.typ - Capitolo 2: Teoria degli Insiemi (Slide 31–91)
#import "template.typ": *

= Capitolo 2: Teoria degli Insiemi #slidebadge("31–91")

== 2.1 Il Concetto di Insieme e le Proprietà di Base #slidebadge("31–39")

*In parole semplici:*
L'insieme è il mattone elementare su cui è costruita la matematica moderna e l'informatica: rappresenta semplicemente un raggruppamento o collezione di oggetti distinti, identificati da un criterio oggettivo e non ambiguo che stabilisce per ciascun elemento se fa parte oppure no della collezione.

#defbox("Teoria Assiomatica vs Teoria Ingenua degli Insiemi [Slide 32–33]", [
  - *Nozione primitiva:* Nei nostri discorsi assumiamo il concetto intuitivo di insieme come *nozione primitiva* (un'idea fondamentale assunta a priori senza una definizione circolare).
  - *Teoria Assiomatica di Zermelo-Fraenkel (ZF) [Slide 32]:* Istituita da Ernst Zermelo (1871–1953) e Abraham Fraenkel (1891–1965), formalizza rigorosamente la teoria degli insiemi mediante un sistema di assiomi per impedire contraddizioni logiche.
  - *Teoria Ingenua degli Insiemi (Naive Set Theory) [Slide 33]:* Fondata dal matematico tedesco *Georg Cantor* (1845–1918), considera l'insieme come una *collezione ben definita di oggetti* (termini sinonimi: _aggregato_, _classe_, _famiglia_). Cantor dimostrò inoltre il risultato epocale che *gli insiemi infiniti non hanno tutti la stessa grandezza* (es. l'infinito dei numeri reali è strettamente più grande di quello dei numeri naturali).
])

=== Caratterizzazione di un Insieme e Relazione di Appartenenza #slidebadge("34")

#defbox("Appartenenza e Non Appartenenza [Slide 34]", [
  Un insieme è univocamente caratterizzato dal suo contenuto, ovvero dalla totalità degli elementi che lo costituiscono.
  - *Appartenenza:* Se $T$ è un insieme e $x$ è un suo elemento, scriviamo:
    $ x in T quad upright("(si legge: 'x appartiene all'insieme T' oppure 'x è un elemento di T')") $
  - *Non Appartenenza:* Se $x$ non appartiene a $T$, neghiamo l'espressione scrivendo:
    $ x in.not T quad upright("(si legge: 'x non appartiene all'insieme T')") $
])

=== L'Assioma di Estensionalità e Uguaglianza tra Insiemi #slidebadge("35")

Dal momento che un insieme è identificato solo e soltanto dagli elementi che contiene, due insiemi che contengono esattamente gli stessi elementi sono il medesimo insieme.

#defbox("Assioma di Estensionalità (Uguaglianza tra Insiemi) [Slide 35]", [
  Due insiemi $A$ e $B$ sono *uguali* se e solo se hanno gli stessi identici elementi. In simboli della logica predicativa:
  $ A = B quad arrow.l.r.double quad (forall x)(x in A arrow.l.r.double x in B) $
])

=== Descrizione di un Insieme: Singoletto e Insieme Vuoto #slidebadge("36–37")

#defbox("Modalità di Descrizione e Insiemi Notevoli [Slide 36–37]", [
  + *Descrizione per Elencazione (Tabulare):* Si specificano esplicitamente tutti gli elementi racchiudendoli tra parentesi graffe: es. $\{1, 2, 3\}$.
  + *Singoletto (Singleton):* La notazione $\{a\}$ indica l'insieme costituito dal *solo elemento* $a$.
  + *Insieme Vuoto:* Con il simbolo $emptyset$ (o ${}$) indichiamo l'insieme speciale che *non contiene alcun elemento*:
    $ emptyset = brace.l x : x != x brace.r, quad (forall x)(x in.not emptyset) $
])

*Conseguenze immediate dell'Estensionalità [Slide 37]:*
+ *Non rilevanza delle ripetizioni:* Gli insiemi $A = \{1, 2, 3\}$ e $B = \{2, 3, 1, 2, 3\}$ sono rigorosamente *uguali* ($A = B$) perché contengono gli stessi elementi. In un insieme ogni elemento compare una sola volta.
+ *Non rilevanza dell'ordine:* Gli insiemi $A = \{1, 2, 3\}$ e $B = \{3, 1, 2\}$ sono *uguali* ($A = B$). L'ordine di elencazione non ha alcuna influenza.

=== Descrizione per Proprietà Predicativa (Comprensione) #slidebadge("37–38")

Più in generale, quando gli elementi sono infiniti o troppo numerosi per essere elencati, un insieme si specifica indicando una proprietà caratteristica $P$:
$ brace.l x : upright("la proprietà ") P upright(" è vera per ") x brace.r equiv brace.l x : P(x) brace.r $

#defbox("Cosa Significa Proprietà 'Ben Definita'? [Slide 38]", [
  Una proprietà $P$ è *ben definita* se e solo se, per ogni possibile valore o oggetto $x$, la proposizione $P(x)$ può assumere in modo inequivocabile solo uno dei due valori di verità: *Vero* o *Falso* (anche qualora non fossimo momentaneamente in grado di calcolarlo).
])

*Esempi delle slide:*
- *Insieme valido:* Sia $P$ la proprietà di "essere nato il primo o l'ultimo giorno del mese": $\{x : P(x)\}$ è un insieme ben definito.
- *Insieme valido:* Sia $P$ la proprietà di "essere un divisore di $10^(1000) + 1$": $\{x : P(x)\}$ è un insieme ben definito, anche se la fattorizzazione di tale numero mastodontico è computazionalmente difficilissima.
- *Controesempio (NON è un insieme):* Sia $P$ la proprietà di "essere alto": $\{x : P(x)\}$ *non è un insieme*, poiché il concetto di altezza è soggettivo, sfumato e non bivalente.

=== Cardinalità di un Insieme #slidebadge("39")

#defbox("Definizione di Cardinalità [Slide 39]", [
  Dato un insieme $A$, il numero di elementi distinti che lo costituisce è denominato *cardinalità* dell'insieme ed è denotato con il simbolo $|A|$ (oppure $c(A)$ o $\# A$).
  - Se $|A|$ è un numero intero naturale ($|A| in NN$), l'insieme si dice *finito*.
  - Altrimenti, l'insieme si dice *infinito* (notazione $|A| = +infinity$ nel contesto elementare).
])

*Esempi delle slide:*
- Cardinalità del vuoto: $|emptyset| = 0$.
- Cardinalità di un singoletto: $|\{a\}| = 1$.
- Cardinalità dell'insieme $\{1, 2, 3\}$: $|\{1, 2, 3\}| = 3$.
- Cardinalità dei numeri pari: $|{x : x upright(" è un numero pari")}| = +infinity$.

#warnbox("Attenzione ai trabocchetti: Differenza tra ∅ e {∅}!", [
  Uno degli errori più insidiosi all'esame è confondere l'insieme vuoto $emptyset$ con l'insieme che contiene l'insieme vuoto $\{emptyset\}$:
  - $emptyset$ è una scatola completamente vuota: la sua cardinalità è $|emptyset| = 0$.
  - $\{emptyset\}$ è una scatola che contiene al suo interno un'altra scatola (vuota): ha un elemento, per cui $|\{emptyset\}| = 1$!
  Inoltre, $emptyset != \{0\}$, poiché $0 in \{0\}$, mentre $emptyset$ non ha elementi.
])

== 2.2 Relazione di Inclusione e Insiemi Numerici #slidebadge("40–46")

*In parole semplici:*
Un insieme $A$ è contenuto in $B$ se ogni elemento che appartiene ad $A$ si trova anche dentro $B$. È come dire che tutti gli studenti di Informatica dell'Università di Catania sono anche studenti universitari.

#defbox("Definizione Formale di Inclusione (Sottoinsieme) [Slide 41]", [
  Siano dati due insiemi $A$ e $B$. Diciamo che $A$ è un *sottoinsieme* di $B$ (o che $A$ è *incluso* in $B$), e lo denotiamo con:
  $ A subset.eq B quad arrow.l.r.double quad (forall x)(x in A arrow.r.double x in B) $
  Se $A subset.eq B$, diciamo equivalentemente che $B$ è un *sovrainsieme* di $A$, e lo denotiamo con $B supset.eq A$.
])

=== Sottoinsiemi Propri vs Impropri #slidebadge("42")

Dalla definizione formale si nota subito che la relazione $A subset.eq B$ è soddisfatta anche nel caso in cui $A = B$ (infatti ogni insieme è sottoinsieme di se stesso: $A subset.eq A$).
- *Inclusione Propria (Sottoinsieme Proprio):*
  Per esprimere che $A subset.eq B$ ma $A$ è diverso da $B$ (cioè *esistono elementi di $B$ che non appartengono ad $A$*), scriviamo:
  $ A subset B quad upright("(oppure ") B supset A) quad arrow.l.r.double quad (A subset.eq B and A != B) $
  In tal caso diciamo che $A$ è un sottoinsieme proprio di $B$ (o che $A$ è propriamente contenuto in $B$).

=== Costruzione di Sottoinsiemi Mediante Predicati #slidebadge("42–43")

Possiamo specificare un sottoinsieme di un insieme noto $T$ isolando gli elementi che soddisfano una certa proprietà $P(x)$:
$ brace.l x : x in T and P(x) brace.r $

*Esempio delle slide [Slide 43]:*
Sia $T$ l'insieme dei numeri interi positivi da 1 a 100: $T = \{1, 2, 3, dots, 100\}$.
Sia $P(x)$ la proprietà di "essere un multiplo di 10". Allora:
$ brace.l x : x in T and P(x) brace.r = \{10, 20, 30, 40, 50, 60, 70, 80, 90, 100\} $

=== Insiemi Discreti #slidebadge("44")

#defbox("Definizione Intuitiva di Insieme Discreto [Slide 44]", [
  Un insieme $A$ si dice *discreto* se è possibile ordinare i suoi elementi in maniera tale che *tra un qualunque elemento ed il suo successivo nell'ordinamento dato non vi siano altri elementi dell'insieme*.
  In altre parole, un insieme discreto è composto da elementi tra loro "isolati".
  - *Esempi:* Ogni insieme finito è discreto. In particolare, anche l'insieme vuoto $emptyset$ è discreto.
])

=== Gli Insiemi Numerici Fondamentali #slidebadge("45–46")

#defbox("Insiemi Numerici e Catena di Inclusione [Slide 45–46]", [
  Ricordiamo la definizione degli insiemi numerici standard della matematica:
  - $NN = \{0, 1, 2, 3, 4, dots\}$: insieme dei numeri naturali.
  - $ZZ = \{dots, -3, -2, -1, 0, 1, 2, 3, dots\}$: insieme degli interi relativi.
  - $QQ = brace.l n / m : n, m in ZZ, m != 0 brace.r$: insieme dei numeri razionali.
  - $RR = brace.l x : x upright(" è razionale o irrazionale") brace.r$: insieme dei numeri reali.
  - $CC = brace.l a + i b : a, b in RR, i^2 = -1 brace.r$: insieme dei numeri complessi.
  Vale la celebre catena di inclusioni proprie:
  $ NN subset ZZ subset QQ subset RR subset CC $
])

#align(center)[
#table(
  columns: (1fr, 2.5fr, 2.5fr),
  align: (center, left, center),
  [Insieme], [Denominazione], [Natura Topologica [Slide 46]],
  [$NN$], [Insieme dei numeri naturali], [*Discreto*],
  [$ZZ$], [Insieme degli interi relativi], [*Discreto*],
  [$QQ$], [Insieme dei numeri razionali], [*Né discreto né continuo* (Denso)],
  [$RR$], [Insieme dei numeri reali], [*Continuo*],
  [$CC$], [Insieme dei numeri complessi], [*Continuo*]
)
]

#didatticabox("Aggiunta didattica: Perché Q è 'né discreto né continuo'?", [
  $QQ$ non è discreto perché è *denso*: tra due numeri razionali distinti $q_1 < q_2$ esiste sempre un terzo razionale (ad esempio la media $(q_1+q_2)/2$), quindi nessun razionale ha un "successore immediato". Tuttavia non è neppure continuo poiché presenta "buchi" in corrispondenza dei numeri irrazionali (come $sqrt(2)$ o $pi$), che vengono colmati solo passando a $RR$ tramite il completamento di Dedekind/Cauchy.
])

== 2.3 Operazioni Fondamentali tra Insiemi #slidebadge("47–60")

*In parole semplici:*
Così come possiamo sommare o moltiplicare i numeri, possiamo combinare gli insiemi: unendoli (mettendo tutto insieme), intersecandoli (prendendo solo ciò che hanno in comune) o sottraendoli.

#defbox("Cenni Storici: Giuseppe Peano [Slide 47]", [
  I simboli universali di unione ($union$), intersezione ($inter$) e appartenenza ($in$) furono introdotti dal matematico e logico piemontese *Giuseppe Peano* (1858–1932) alla fine dell'Ottocento nel suo fondamentale trattato _Formulario Mathematico_.
])

=== Unione di Insiemi #slidebadge("48–49")

#defbox("Definizione di Unione [Slide 48]", [
  L'*unione* di due insiemi $A$ e $B$, indicata con $A union B$, è l'insieme formato da quegli elementi che appartengono ad *almeno uno* dei due insiemi:
  $ A union B = brace.l x : x in A upright(" oppure ") x in B brace.r $
])

*Esempio delle slide [Slide 48]:*
Se $A = \{1, 2, 3\}$ e $B = \{3, 4, 5\}$, allora:
$ A union B = \{1, 2, 3, 4, 5\} $
Si noti che l'elemento comune $3$ compare nell'unione *una sola volta*, in ossequio alla definizione di insieme.

#thmbox("Proprietà dell'Unione [Slide 49]", [
  L'operazione di unione è *commutativa* e *associativa*:
  + $A union B = B union A$ (Commutatività)
  + $A union (B union C) = (A union B) union C$ (Associatività)
])

=== Intersezione di Insiemi e Insiemi Disgiunti #slidebadge("50–51")

#defbox("Definizione di Intersezione e Insiemi Disgiunti [Slide 50–51]", [
  L'*intersezione* di due insiemi $A$ e $B$, indicata con $A inter B$, è l'insieme formato da quegli elementi che appartengono a *entrambi* gli insiemi:
  $ A inter B = brace.l x : x in A upright(" e ") x in B brace.r $
  - *Insiemi Disgiunti:* Due insiemi $A$ e $B$ si dicono *disgiunti* se non hanno alcun elemento in comune, ovvero se la loro intersezione è l'insieme vuoto:
    $ A inter B = emptyset $
])

*Esempio delle slide [Slide 50]:*
Se $A = \{1, 2, 3\}$ e $B = \{3, 4, 5\}$, allora:
$ A inter B = \{3\} $

#thmbox("Proprietà dell'Intersezione [Slide 51]", [
  Anche l'intersezione gode delle proprietà commutativa e associativa:
  + $A inter B = B inter A$ (Commutatività)
  + $A inter (B inter C) = (A inter B) inter C$ (Associatività)
])

=== Cardinalità dell'Unione (Principio di Inclusione-Esclusione) #slidebadge("52")

#thmbox("Formula di Cardinalità dell'Unione [Slide 52]", [
  Se $A$ e $B$ sono insiemi finiti, la cardinalità della loro unione è data da:
  $ |A union B| = |A| + |B| - |A inter B| $
  *Caso particolare (Insiemi disgiunti):* Se $A inter B = emptyset$, allora $|A inter B| = 0$, per cui la formula si riduce a:
  $ |A union B| = |A| + |B| $
])

*Spiegazione del perché:*
Se sommiamo semplicemente $|A| + |B|$, gli elementi che stanno nell'intersezione $A inter B$ vengono contati due volte (una volta dentro $|A|$ e una dentro $|B|$). Per ottenere il conteggio corretto degli elementi distinti, dobbiamo sottrarre una volta la cardinalità dell'intersezione.

=== Proprietà Formali: Idempotenza, Distributività e Assorbimento #slidebadge("53")

#thmbox("Proprietà Formali di Unione e Intersezione [Slide 53]", [
  - *Idempotenza:*
    $ A inter A = A quad upright("e") quad A union A = A $
  - *Proprietà Distributiva:*
    $ A inter (B union C) = (A inter B) union (A inter C) quad (inter upright(" si distribuisce su ") union) $
    $ A union (B inter C) = (A union B) inter (A union C) quad (union upright(" si distribuisce su ") inter) $
  - *Proprietà di Assorbimento:*
    $ A inter (A union B) = A quad upright("(l'intersezione tra un insieme e uno che lo contiene dà l'insieme dato)") $
    $ A union (A inter B) = A quad upright("(l'unione tra un insieme e un suo sottoinsieme dà l'insieme dato)") $
])

=== Differenza di due Insiemi #slidebadge("54")

#defbox("Definizione di Differenza [Slide 54]", [
  La *differenza* tra due insiemi $A$ e $B$, denotata con $A without B$ (o $A - B$), è l'insieme formato dagli elementi del primo insieme $A$ che *non appartengono* al secondo insieme $B$:
  $ A without B = brace.l x : x in A upright(" e ") x in.not B brace.r $
  - *Cardinalità della differenza:* Se $A$ e $B$ sono finiti:
    $ |A without B| = |A| - |A inter B| $
])

*Esempio delle slide [Slide 54]:*
Se $A = \{1, 2, 3\}$ e $B = \{3, 4, 5\}$, allora $A without B = \{1, 2\}$, poiché l'elemento comune $3$ viene rimosso da $A$.

=== Diagrammi di Venn a 3 Insiemi e le 8 Regioni #slidebadge("55–56")

#defbox("Diagrammi di Venn [Slide 55–56]", [
  Introdotti dal matematico inglese *John Venn* (1834–1923), rappresentano graficamente le relazioni tra insiemi attraverso regioni chiuse del piano.
  Dati tre insiemi $A, B, C$, il diagramma suddivide il piano in esattamente *8 regioni disgiunte*:
  + $A without (B union C)$: elementi appartenenti solo ad $A$.
  + $B without (A union C)$: elementi appartenenti solo a $B$.
  + $C without (A union B)$: elementi appartenenti solo a $C$.
  + $(A inter B) without C$: elementi comuni ad $A$ e $B$, ma esterni a $C$.
  + $(A inter C) without B$: elementi comuni ad $A$ e $C$, ma esterni a $B$.
  + $(B inter C) without A$: elementi comuni a $B$ e $C$, ma esterni a $A$.
  + $A inter B inter C$: elementi comuni a tutti e tre gli insiemi.
  + La regione esterna ad $A union B union C$: elementi che non appartengono ad alcuno dei tre insiemi.
  *Regola generale [Slide 56]:* Per una famiglia di $n$ insiemi, il diagramma di Venn genera $2^n$ regioni elementari (alcune delle quali possono essere vuote).
])

=== Complemento di un Insieme rispetto all'Universo #slidebadge("57–58")

#defbox("Definizione di Complemento [Slide 57]", [
  Se assumiamo che tutti gli insiemi considerati siano sottoinsiemi di un prefissato *insieme universo* $U$, dato $A subset.eq U$ l'insieme $U without A$ viene detto *complemento di $A$ rispetto a $U$*.
  Notazioni ammesse: $A^c$ oppure $macron(A)$.
  $ A^c = U without A = brace.l x in U : x in.not A brace.r $
  - *Cardinalità del complemento:* Se $U$ è finito: $|A^c| = |U| - |A|$.
])

*Esempio delle slide [Slide 57]:*
Se $U = \{1, 2, 3, dots, 10\}$ e $A = \{1, 2, 3\}$, allora $A^c = \{4, 5, 6, 7, 8, 9, 10\}$.

#thmbox("Proprietà Fondamentali del Complemento [Slide 58]", [
  + *Involuzione (Doppio Complemento):*
    $ (A^c)^c = A $
  + *Prima Legge di De Morgan per insiemi:*
    $ (A inter B)^c = A^c union B^c quad upright("(il complemento dell'intersezione è l'unione dei complementi)") $
  + *Seconda Legge di De Morgan per insiemi:*
    $ (A union B)^c = A^c inter B^c quad upright("(il complemento dell'unione è l'intersezione dei complementi)") $
])

=== Differenza Simmetrica di due Insiemi #slidebadge("59–60")

#defbox("Definizione di Differenza Simmetrica [Slide 59]", [
  La *differenza simmetrica* di due insiemi $A$ e $B$, denotata con $A Delta B$, è l'unione delle due differenze:
  $ A Delta B = (A without B) union (B without A) $
  È l'insieme degli elementi che appartengono ad $A$ oppure a $B$, ma *non ad entrambi*.
])

*Esempio delle slide [Slide 59]:*
Se $A = \{1, 2, 3\}$ e $B = \{3, 4, 5\}$, allora $A without B = \{1, 2\}$, $B without A = \{4, 5\}$, per cui:
$ A Delta B = \{1, 2, 4, 5\} $

#thmbox("Proprietà e Cardinalità della Differenza Simmetrica [Slide 60]", [
  - *Proprietà algebriche:* Commutativa ($A Delta B = B Delta A$) e Associativa ($A Delta (B Delta C) = (A Delta B) Delta C$).
  - *Formulazione equivalente:*
    $ A Delta B = (A union B) without (A inter B) $
  - *Cardinalità (per insiemi finiti):*
    $ |A Delta B| = |A without B| + |B without A| = (|A| - |A inter B|) + (|B| - |B inter A|) = |A| + |B| - 2|A inter B| $
])

== 2.4 Metodi di Dimostrazione Diretta ed Esempi Guidati #slidebadge("61–64")

*In parole semplici:*
Come si dimostra rigorosamente che una proprietà insiemistica è vera per qualsiasi insieme? Non basta fare un disegnino: bisogna prendere un generico elemento $x$ e mostrare che, seguendo le regole logiche, appartiene all'insieme a destra se e solo se apparteneva a quello a sinistra.

#defbox("Le Tre Tipologie Fondamentali di Dimostrazione Diretta [Slide 61]", [
  + *Per dimostrare che $A subset.eq B$:* Si considera un generico elemento $x in A$ e, mediante definizioni e passaggi logici motivati, si dimostra che necessariamente $x in B$.
  + *Per dimostrare che $A = B$:* Per l'assioma di estensionalità, si dimostra la *doppia inclusione*:
    $ upright("Passo 1: ") A subset.eq B quad upright("e") quad upright("Passo 2: ") B subset.eq A $
  + *Per dimostrare che $A = emptyset$:* Si assume per assurdo che esista un elemento $x in A$ e si dimostra che la definizione di appartenenza ad $A$ conduce a una contraddizione logica.
])

=== Esempio Completo delle Slide: $(A without B) union (B without A) = (A union B) without (A inter B)$ #slidebadge("62–63")

Dimostriamo per doppia inclusione l'uguaglianza tra le due forme della differenza simmetrica:

*Parte 1: Dimostriamo che $(A without B) union (B without A) subset.eq (A union B) without (A inter B)$ [Slide 62]*
Sia $x$ un elemento generico tale che $x in (A without B) union (B without A)$. Dalla definizione di unione, si presentano due casi possibili:
- *Caso $C_1$: $x in A without B$.*
  1. Per definizione di differenza, $x in A$ e $x in.not B$.
  2. Dal fatto che $x in A$, ne deduciamo che $x in A union B$ (perché l'unione contiene tutti gli elementi di $A$ e di $B$).
  3. Dal fatto che $x in.not B$, ne deduciamo che $x in.not A inter B$ (poiché per appartenere all'intersezione dovrebbe appartenere ad entrambi).
  4. Ricapitolando: $x in A union B$ e $x in.not A inter B$, da cui per definizione di differenza segue che $x in (A union B) without (A inter B)$.
- *Caso $C_2$: $x in B without A$.*
  1. Per definizione di differenza, $x in B$ e $x in.not A$.
  2. Dal fatto che $x in B$, segue immediatamente che $x in A union B$.
  3. Dal fatto che $x in.not A$, deduciamo che $x in.not A inter B$.
  4. Dunque $x in A union B$ e $x in.not A inter B$, il che implica $x in (A union B) without (A inter B)$.
In entrambi i casi l'inclusione è verificata: $(A without B) union (B without A) subset.eq (A union B) without (A inter B)$.

*Parte 2: Dimostriamo che $(A without B) union (B without A) supset.eq (A union B) without (A inter B)$ [Slide 63]*
Sia $x$ un elemento generico tale che $x in (A union B) without (A inter B)$.
1. Per definizione di differenza, $x in A union B$ e contemporaneamente $x in.not A inter B$.
2. Essendo $x in A union B$, $x$ appartiene ad almeno uno tra $A$ e $B$. Ma poiché $x in.not A inter B$, $x$ non appartiene a entrambi contemporaneamente.
3. Ne consegue che $x$ deve appartenere ad *uno solo* dei due insiemi $A$ e $B$. Distinguiamo i due casi:
   - *Caso $C_1$: $x in A$ e $x in.not B$.* Per definizione di differenza, $x in A without B$. Dunque $x in (A without B) union (B without A)$.
   - *Caso $C_2$: $x in B$ e $x in.not A$.* Per definizione, $x in B without A$. Dunque $x in (A without B) union (B without A)$.
In entrambi i casi abbiamo $x in (A without B) union (B without A)$.
Avendo dimostrato entrambe le inclusioni (.eq$ e .eq$), per l'assioma di estensionalità risulta rigorosamente provato che:
$ (A without B) union (B without A) = (A union B) without (A inter B) $

=== I 10 Esercizi di Dimostrazione Insiemistica Svolti Passo per Passo #slidebadge("64")

#eserciziobox("I 10 Esercizi Fondamentali su Insiemi [Slide 64]", [
  Dimostrare direttamente le seguenti 10 identità:
  - *E1:* $(A without B) union (C without B) = (A union C) without B$
  - *E2:* $(A without B) inter (C without B) = (A inter C) without B$
  - *E3:* $(A without B) without C = A without (B union C)$
  - *E4:* $A without (B without C) = (A without B) union (A inter B inter C)$
  - *E5:* $(A without C) inter (B without C) inter (A without B) = emptyset$
  - *E6:* $(A inter B)^c = A^c union B^c$ (De Morgan)
  - *E7:* $(A union B)^c = A^c inter B^c$ (De Morgan)
  - *E8:* $A Delta (B Delta C) = (A Delta B) Delta C$
  - *E9:* $(A without B) union (B without A) = (A union B) without (A inter B)$
  - *E10:* $(A union B) without (A Delta B) = A inter B$
])

*Soluzione E1: $(A without B) union (C without B) = (A union C) without B$*
1. *($subset.eq$):* Sia $x in (A without B) union (C without B)$. Allora $x in A without B$ oppure $x in C without B$.
   - Se $x in A without B$: $x in A$ e $x in.not B$. Poiché $x in A$, allora $x in A union C$. Avendo anche $x in.not B$, segue $x in (A union C) without B$.
   - Se $x in C without B$: $x in C$ e $x in.not B$. Poiché $x in C$, allora $x in A union C$. Dunque $x in (A union C) without B$.
2. *($supset.eq$):* Sia $x in (A union C) without B$. Allora $x in A union C$ e $x in.not B$. Poiché $x in A union C$, abbiamo $x in A$ oppure $x in C$.
   - Se $x in A$: con $x in.not B$ si ha $x in A without B subset.eq (A without B) union (C without B)$.
   - Se $x in C$: con $x in.not B$ si ha $x in C without B subset.eq (A without B) union (C without B)$. Uguaglianza dimostrata.

*Soluzione E2: $(A without B) inter (C without B) = (A inter C) without B$*
1. $x in (A without B) inter (C without B) arrow.l.r.double (x in A without B) and (x in C without B)$.
2. Per definizione di differenza: $(x in A and x in.not B) and (x in C and x in.not B)$.
3. Per commutatività e associatività di $and$: $(x in A and x in C) and x in.not B$.
4. Per definizione di intersezione: $x in (A inter C) and x in.not B$.
5. Per definizione di differenza: $x in (A inter C) without B$. L'equivalenza logica dimostra la doppia inclusione.

*Soluzione E3: $(A without B) without C = A without (B union C)$*
1. $x in (A without B) without C arrow.l.r.double x in (A without B) and x in.not C$.
2. Traducendo il primo termine: $(x in A and x in.not B) and x in.not C arrow.l.r.double x in A and (x in.not B and x in.not C)$.
3. Per la legge di De Morgan della logica: $(x in.not B and x in.not C) arrow.l.r.double not (x in B or x in C) arrow.l.r.double x in.not (B union C)$.
4. Dunque $x in A and x in.not (B union C) arrow.l.r.double x in A without (B union C)$. Identità provata.

*Soluzione E4: $A without (B without C) = (A without B) union (A inter B inter C)$*
1. $x in A without (B without C) arrow.l.r.double x in A and not (x in B and x in.not C)$.
2. Applicando De Morgan alla negazione: $x in A and (x in.not B or x in C)$.
3. Distribuendo $x in A$: $(x in A and x in.not B) or (x in A and x in C)$.
4. Nella seconda parte, poiché $x$ può appartenere o meno a $B$, possiamo scrivere $x in A and x in C arrow.l.r.double (x in A and x in.not B and x in C) or (x in A and x in B and x in C)$.
5. Il primo pezzo è contenuto in $A without B$, quindi l'unione si riduce esattamente a:
   $ (A without B) union (A inter B inter C) $.

*Soluzione E5: $(A without C) inter (B without C) inter (A without B) = emptyset$*
Dimostriamo per assurdo che l'insieme è vuoto:
1. Supponiamo esista un elemento $x in (A without C) inter (B without C) inter (A without B)$.
2. Allora $x$ deve appartenere a ciascuno dei tre insiemi:
   - Da $x in A without B$ segue che $x in A$ e *soprattutto* $x in.not B$.
   - Da $x in B without C$ segue che *$x in B$* e $x in.not C$.
3. Abbiamo ottenuto contemporaneamente $x in.not B$ e $x in B$, che è una palese *contraddizione logica* ($p and not p$).
4. Non potendo esistere alcun elemento che soddisfi tale appartenenza, l'insieme è necessariamente $emptyset$.

*Soluzione E6: $(A inter B)^c = A^c union B^c$ (Legge di De Morgan)*
1. $x in (A inter B)^c arrow.l.r.double x in U and x in.not (A inter B)$.
2. $x in.not (A inter B) arrow.l.r.double not (x in A and x in B)$.
3. Per la legge di De Morgan della logica proposizionale: $not (x in A and x in B) arrow.l.r.double x in.not A or x in.not B$.
4. Quindi $(x in U and x in.not A) or (x in U and x in.not B) arrow.l.r.double x in A^c or x in B^c arrow.l.r.double x in A^c union B^c$.

*Soluzione E7: $(A union B)^c = A^c inter B^c$ (Legge di De Morgan)*
1. $x in (A union B)^c arrow.l.r.double x in U and x in.not (A union B)$.
2. $x in.not (A union B) arrow.l.r.double not (x in A or x in B) arrow.l.r.double (x in.not A and x in.not B)$.
3. Combinando con $x in U$: $(x in U and x in.not A) and (x in U and x in.not B) arrow.l.r.double x in A^c and x in B^c arrow.l.r.double x in A^c inter B^c$.

*Soluzione E8: $A Delta (B Delta C) = (A Delta B) Delta C$ (Associatività della Differenza Simmetrica)*
1. Ricordiamo che un elemento appartiene a una differenza simmetrica se e solo se appartiene a un numero *dispari* degli insiemi considerati.
2. Formalmente, esprimendo l'appartenenza tramite la somma modulo 2 (funzione caratteristica $chi$):
   $ chi_(X Delta Y)(x) = (chi_X (x) + chi_Y (x)) mod 2 $
3. Poiché l'addizione nei numeri interi (e modulo 2) è associativa:
   $ chi_(A Delta (B Delta C))(x) = (chi_A (x) + (chi_B (x) + chi_C (x))) mod 2 = ((chi_A (x) + chi_B (x)) + chi_C (x)) mod 2 = chi_((A Delta B) Delta C)(x) $
4. Avendo le stesse funzioni caratteristiche, per estensionalità gli insiemi coincidono.

*Soluzione E9: $(A without B) union (B without A) = (A union B) without (A inter B)$*
Dimostrata dettagliatamente per casi $C_1$ e $C_2$ nelle sezioni precedenti [Slide 62–63].

*Soluzione E10: $(A union B) without (A Delta B) = A inter B$*
1. Ricordiamo che $A Delta B = (A union B) without (A inter B)$.
2. Poniamo $X = A union B$ e $Y = A inter B$. Poiché $Y subset.eq X$, abbiamo $A Delta B = X without Y$.
3. La formula diventa: $X without (X without Y)$.
4. Per qualsiasi coppia di insiemi con $Y subset.eq X$, togliere da $X$ gli elementi che stanno in $X$ ma non in $Y$ lascia esattamente gli elementi di $Y$:
   $ x in X without (X without Y) arrow.l.r.double x in X and not (x in X and x in.not Y) arrow.l.r.double x in X and (x in.not X or x in Y) arrow.l.r.double x in X and x in Y arrow.l.r.double x in Y $
5. Poiché $Y = A inter B$, otteniamo esattamente $A inter B$.

== 2.5 Famiglie di Insiemi e Insieme delle Parti #slidebadge("65–73")

*In parole semplici:*
Un insieme può contenere a sua volta altri insiemi come suoi elementi (es. una cartella che contiene altre cartelle). L'insieme delle parti è la collezione gigantesca che contiene *tutti i possibili sottoinsiemi* che si possono formare a partire da un insieme dato.

#defbox("Definizione di Insieme delle Parti (Insieme Potenza) [Slide 65]", [
  Dato un insieme $T$, consideriamo l'insieme i cui elementi sono tutte le parti o sottoinsiemi di $T$.
  Questo insieme viene detto *Insieme delle parti* di $T$, o *insieme potenza* di $T$, e si indica con il simbolo:
  $ cal(P)(T) quad upright("oppure") quad upright("pow")(T) $
  In simboli formali:
  $ cal(P)(T) = brace.l X : X subset.eq T brace.r $
  Un insieme di insiemi, come ad esempio l'insieme delle parti, viene comunemente denominato *famiglia di insiemi*.
])

*Esempio fondamentale delle slide [Slide 65]:*
Sia $T = \{1, 2, 3\}$. I suoi sottoinsiemi sono:
$ cal(P)(T) = brace.l emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}, \{1, 3\}, \{2, 3\}, \{1, 2, 3\} brace.r $
Notiamo che $|cal(P)(T)| = 8$ elementi.

=== Cardinalità dell'Insieme delle Parti e Crescita Esponenziale #slidebadge("66")

Quanti elementi contiene $cal(P)(T)$ al variare della dimensione di $T$?
- Se $T = emptyset$ ($|T| = 0$): ha un solo sottoinsieme, ovvero $emptyset$. Quindi $cal(P)(emptyset) = \{emptyset\}$ e $|cal(P)(emptyset)| = 1 = 2^0$.
- Se $|T| = 1$ ($T = \{a\}$): i sottoinsiemi sono $emptyset$ e $T$. Quindi $cal(P)(T) = \{emptyset, T\}$ e $|cal(P)(T)| = 2 = 2^1$.
- Se $|T| = 2$ ($T = \{a, b\}$): i sottoinsiemi sono $emptyset, \{a\}, \{b\}, \{a, b\}$. Dunque $|cal(P)(T)| = 4 = 2^2$.
- Se $|T| = 3$: come visto sopra, contiene $8 = 2^3$ elementi.

#thmbox("Teorema di Cardinalità dell'Insieme delle Parti [Slide 66]", [
  Per ogni insieme finito $T$ di cardinalità $|T| = n$, la cardinalità dell'insieme delle parti è:
  $ |cal(P)(T)| = 2^n = 2^(|T|) $
  *Intuizione informatica:* Ogni elemento di $T$ può essere indipendentemente "incluso" (bit 1) oppure "escluso" (bit 0) da un generico sottoinsieme. Avendo 2 scelte binarie indipendenti per ciascuno degli $n$ elementi, il numero totale di configurazioni possibili è $2 times 2 times dots times 2 = 2^n$.
])

=== Esempi Particolari e Proprietà P1 e P2 #slidebadge("67–69")

*Esempi notevoli delle slide [Slide 67]:*
- *E1:* $cal(P)(emptyset) = \{emptyset\}$ (insieme contenente l'insieme vuoto).
- *E2:* $cal(P)(\{emptyset\}) = \{emptyset, \{emptyset\}\}$ (cardinalità 2).
- *E3:* Sia $T = \{a, \{a, b\}\}$. I suoi elementi sono $a$ e l'insieme $\{a, b\}$. Dunque:
  $ cal(P)(\{a, \{a, b\}\}) = brace.l emptyset, \{a\}, \{\{a, b\}\}, \{a, \{a, b\}\} brace.r $

#thmbox("Proprietà P1: Distributività su Intersezione [Slide 67–68]", [
  $ cal(P)(A inter B) = cal(P)(A) inter cal(P)(B) $
  *Dimostrazione [Slide 68]:*
  + *Caso $subset.eq$:* Supponiamo $X in cal(P)(A inter B)$. Dalla definizione di insieme delle parti, $X subset.eq A inter B$. Ne segue che $X subset.eq A$ e $X subset.eq B$. Possiamo allora concludere che $X in cal(P)(A)$ e $X in cal(P)(B)$, da cui per definizione di intersezione $X in cal(P)(A) inter cal(P)(B)$.
  + *Caso $supset.eq$:* Viceversa, supponiamo $X in cal(P)(A) inter cal(P)(B)$. Allora $X in cal(P)(A)$ e $X in cal(P)(B)$. Per definizione di insieme delle parti, $X subset.eq A$ e $X subset.eq B$. Quindi ogni elemento di $X$ appartiene sia ad $A$ sia a $B$, ovvero $X subset.eq A inter B$, il che implica $X in cal(P)(A inter B)$.
  Essendo dimostrate entrambe le inclusioni, l'uguaglianza è provata.
])

#thmbox("Proprietà P2: Inclusione Stretta su Unione [Slide 67, 69]", [
  $ cal(P)(A union B) supset cal(P)(A) union cal(P)(B) $
  *Dimostrazione [Slide 69]:*
  + *Dimostrazione dell'inclusione ($supset.eq$):* Supponiamo $X in cal(P)(A) union cal(P)(B)$. Allora $X in cal(P)(A)$ oppure $X in cal(P)(B)$. Nel primo caso $X subset.eq A$; nel secondo caso $X subset.eq B$. In entrambi i casi, poiché sia $A$ sia $B$ sono sottoinsiemi di $A union B$, ne deduciamo che $X subset.eq A union B$, da cui $X in cal(P)(A union B)$.
  + *Controesempio per la non uguaglianza ($!=$):* Siano $A = \{1, 2\}$ e $B = \{1, 3\}$.
    L'unione è $A union B = \{1, 2, 3\}$.
    Consideriamo il sottoinsieme $X = \{1, 2, 3\}$.
    Evidentemente $X subset.eq A union B$, quindi $X in cal(P)(A union B)$.
    Tuttavia $X cancel(subset.eq) A$ (manca il 3) e $X cancel(subset.eq) B$ (manca il 2). Dunque $X in.not cal(P)(A)$ e $X in.not cal(P)(B)$, da cui $X in.not cal(P)(A) union cal(P)(B)$.
  L'inclusione è quindi stretta ($supset$).
])

=== Diagrammi di Venn di Famiglie di Insiemi #slidebadge("70")

#defbox("Caratterizzazione Algebrica delle Regioni di Venn [Slide 70]", [
  Sia data una famiglia di $n$ insiemi $cal(F) = \{A_1, A_2, dots, A_n\}$. Le regioni del diagramma di Venn di $cal(F)$ sono caratterizzate univocamente dai sottoinsiemi $G subset.eq cal(F)$.
  Nello specifico, ogni sottoinsieme $G subset.eq cal(F)$ individua la regione formata dagli elementi che appartengono a tutti gli insiemi di $G$ e a nessun insieme esterno a $G$:
  $ paren(inter.big_(A in G) A) without paren(union.big_(B in cal(F) without G) B) $
  Poiché i sottoinsiemi di una famiglia di $n$ elementi sono $|cal(P)(cal(F))| = 2^n$, il diagramma di Venn genera esattamente $2^n$ regioni distinte.
])

=== Famiglie Infinite e Operazioni Generalizzate #slidebadge("71–73")

#defbox("Famiglie Finite vs Famiglie Infinite [Slide 71]", [
  Una famiglia di insiemi $cal(F)$ è:
  - *Infinita:* se contiene un numero infinito di insiemi ($|cal(F)| = +infinity$).
  - *Finita:* se contiene un numero finito di insiemi ($|cal(F)| in NN$).
  *Distinzione Cruciale:* La finitezza o infinità della famiglia riguarda *quanti insiemi ci sono nella famiglia*, e NON la cardinalità dei singoli insiemi contenuti in essa!
])

*Esempi delle slide [Slide 71]:*
- *Esempio 1:* Sia $cal(F) = \{P, D\}$, dove $P$ è l'insieme di tutti i numeri pari e $D$ è l'insieme di tutti i numeri dispari.
  La famiglia $cal(F)$ contiene solo *2 elementi* (gli insiemi $P$ e $D$), quindi è una *famiglia finita*, sebbene i suoi singoli elementi siano insiemi infiniti!
- *Esempio 2:* Sia $cal(F) = \{P_1, P_2, P_3, dots\}$, dove $P_i = \{2^1, 2^2, dots, 2^i\}$.
  La famiglia $cal(F)$ contiene infiniti insiemi, quindi è una *famiglia infinita*, ma ciascun suo elemento $P_i$ è un insieme finito (di cardinalità $i$).

#defbox("Unione e Intersezione di Famiglie Arbitrarie [Slide 72–73]", [
  Sia $cal(F)$ una famiglia qualunque di insiemi (anche infinita):
  - *Unione Generalizzata [Slide 72]:* È l'insieme costituito dagli elementi che appartengono ad *almeno uno* degli insiemi della famiglia:
    $ union.big_(X in cal(F)) X = brace.l x : (exists X)(X in cal(F) and x in X) brace.r $
  - *Intersezione Generalizzata [Slide 73]:* È l'insieme costituito dagli elementi che appartengono a *tutti* gli insiemi della famiglia:
    $ inter.big_(X in cal(F)) X = brace.l x : (forall X)(X in cal(F) arrow.r.double x in X) brace.r $
])

== 2.6 Chiusura di Famiglie di Insiemi #slidebadge("74–82")

*In parole semplici:*
Un insieme o una famiglia si dice "chiusa" rispetto a un'operazione se, applicando quell'operazione a qualsiasi elemento, il risultato rimane sempre dentro l'insieme stesso, senza mai "fuggire fuori". Se non è chiusa, la "chiusura" è la più piccola estensione che la rende chiusa.

#defbox("Definizione Generale di Insieme Chiuso [Slide 74]", [
  Sia dato un insieme $U$ ed un'operazione $*$ definita su uno o più elementi di $U$. Se il risultato dell'operazione appartiene ancora a $U$, diciamo che $U$ è *chiuso* rispetto all'operazione $*$:
  $ forall x, y in U arrow.r.double x * y in U $
])

*Esempi delle slide [Slide 74–75]:*
- $NN$ è *chiuso* rispetto alla somma ($+$), poiché la somma di due interi non negativi è ancora un intero non negativo.
- $NN$ *non è chiuso* rispetto alla sottrazione ($-$), poiché ad esempio $2 - 5 = -3 in.not NN$.
- $X = \{1, 2, 3\}$ *non è chiuso* rispetto all'operazione di minimo comune multiplo ($upright("mcm")$), poiché $upright("mcm")(2, 3) = 6 in.not X$.
- $X = \{1, 2, 3, 6\}$ è invece *chiuso* rispetto all'operazione $upright("mcm")$ (tutti i multipli comuni a coppie appartengono a $X$).
- L'insieme degli interi relativi $ZZ$ è *chiuso* rispetto alla sottrazione, ma *non è chiuso* rispetto alla divisione ($1 / 2 in.not ZZ$).

=== Chiusura di Famiglie rispetto a Unione e Intersezione #slidebadge("76")

#defbox("Famiglia Chiusa rispetto a Unione / Intersezione [Slide 76]", [
  Sia $cal(F)$ una famiglia di insiemi:
  - $cal(F)$ è *chiusa rispetto all'unione* se per ogni coppia di insiemi $X, Y in cal(F)$, anche $X union Y in cal(F)$.
  - $cal(F)$ è *chiusa rispetto all'intersezione* se per ogni coppia $X, Y in cal(F)$, anche $X inter Y in cal(F)$.
])

*Esempio delle slide [Slide 76]:*
Sia $cal(F) = \{\{1, 2, 3\}, \{1, 2\}, \{1, 3\}\}$.
- Unioni: $\{1, 2\} union \{1, 3\} = \{1, 2, 3\} in cal(F)$. L'unione con $\{1, 2, 3\}$ restituisce se stesso. Quindi $cal(F)$ è *chiusa rispetto all'unione*.
- Intersezioni: $\{1, 2\} inter \{1, 3\} = \{1\}$. Poiché $\{1\} in.not cal(F)$, la famiglia *non è chiusa rispetto all'intersezione*.

=== Famiglia Complemento e Teorema di Dualità #slidebadge("77–78")

#defbox("Famiglia Complemento [Slide 77]", [
  Sia $cal(F) subset.eq cal(P)(U)$ una famiglia di sottoinsiemi di un universo $U$. La *famiglia complemento* di $cal(F)$ rispetto a $U$, denotata con $cal(F)^c$, è la famiglia formata dai complementi di tutti gli insiemi di $cal(F)$:
  $ cal(F)^c = brace.l X^c : X in cal(F) brace.r quad upright("dove ") X^c = U without X $
  Notiamo che per l'involuzione del complemento: $(cal(F)^c)^c = cal(F)$.
])

#thmbox("Teorema di Dualità della Chiusura [Slide 77–78]", [
  La famiglia $cal(F)$ è chiusa rispetto all'unione se e solo se la famiglia complemento $cal(F)^c$ è chiusa rispetto all'intersezione (e reciprocamente).
  
  *Dimostrazione [Slide 78]:*
  + *($arrow.r.double$):* Supponiamo che $cal(F)$ sia chiusa rispetto all'unione. Siano $X, Y in cal(F)^c$. Per definizione di famiglia complemento, esistono due insiemi $A, B in cal(F)$ tali che $X = A^c$ e $Y = B^c$.
    Calcoliamo la loro intersezione:
    $ X inter Y = A^c inter B^c = (A union B)^c quad upright("(per la legge di De Morgan)") $
    Poiché per ipotesi $cal(F)$ è chiusa rispetto all'unione e $A, B in cal(F)$, si ha che $(A union B) in cal(F)$.
    Di conseguenza, il suo complemento $(A union B)^c$ appartiene a $cal(F)^c$. Dunque $X inter Y in cal(F)^c$, e $cal(F)^c$ è chiusa per intersezione.
  + *($arrow.l.double$):* Viceversa, supponiamo che $cal(F)^c$ sia chiusa rispetto all'intersezione. Siano $A, B in cal(F)$.
    Allora $A^c, B^c in cal(F)^c$. Essendo $cal(F)^c$ chiusa per intersezione, abbiamo che $(A^c inter B^c) in cal(F)^c$.
    Ma per la legge di De Morgan, $A^c inter B^c = (A union B)^c$.
    Poiché $(A union B)^c in cal(F)^c$, applicando il complemento otteniamo che $A union B in cal(F)$.
    Dunque $cal(F)$ è chiusa per unione.
])

=== Definizione e Calcolo della Chiusura: $cal(F)_union$ e $cal(F)_inter$ #slidebadge("79–81")

#defbox("Chiusura di una Famiglia rispetto a un'operazione [Slide 79]", [
  Sia $cal(F)$ una famiglia finita di insiemi su un universo $U$ e sia $*$ un'operazione binaria ($union$ o $inter$). Definiamo *chiusura di $cal(F)$ rispetto a $*$* la *più piccola* famiglia $cal(F)_* supset.eq cal(F)$ tale che $cal(F)_*$ sia chiusa rispetto a $*$.
  - *Chiusura rispetto all'unione:*
    $ cal(F)_union = brace.l union.big_(X in cal(F)') X : cal(F)' subset.eq cal(F), cal(F)' != emptyset brace.r $
  - *Chiusura rispetto all'intersezione:*
    $ cal(F)_inter = brace.l inter.big_(X in cal(F)') X : cal(F)' subset.eq cal(F), cal(F)' != emptyset brace.r $
])

*Esempio Chiusura Minima vs Famiglia Sovrabbondante [Slide 80]:*
Sia $cal(F) = \{\{1, 2, 3\}, \{1, 2\}, \{1, 3\}, \{2, 4\}\}$ non chiusa rispetto all'unione.
- Calcoliamo le unioni di coppie:
  $\{1, 2\} union \{2, 4\} = \{1, 2, 4\}$;
  $\{1, 3\} union \{2, 4\} = \{1, 2, 3, 4\}$;
  $\{1, 2, 3\} union \{2, 4\} = \{1, 2, 3, 4\}$.
- La chiusura effettiva è:
  $ cal(F)' = brace.l \{1, 2, 3\}, \{1, 2\}, \{1, 3\}, \{2, 4\}, \{1, 2, 3, 4\}, \{1, 2, 4\} brace.r $
- *Attenzione:* La famiglia $cal(F)'' = cal(F)' union \{\{1, 3, 4\}\}$ è certamente chiusa rispetto all'unione e contiene $cal(F)$, ma *non è la chiusura di $cal(F)$*, poiché l'insieme $\{1, 3, 4\}$ non è generabile da alcuna unione di insiemi di $cal(F)$ (la chiusura deve essere *minima*!).

=== Algoritmo Iterativo di Calcolo #slidebadge("81")

Per calcolare effettivamente la chiusura di una famiglia finita $cal(F)$ con $m = |cal(F)|$ elementi:
+ Poniamo $cal(F)_1 = cal(F)$.
+ Per ogni $i = 2, 3, dots, m$:
  $ cal(F)_i = brace.l X union Y : X in cal(F), Y in cal(F)_(i-1) brace.r $
+ La chiusura finale è:
  $ cal(F)_union = union.big_(i=1)^m cal(F)_i $
(Procedimento del tutto speculare con $inter$ per calcolare $cal(F)_inter$).

=== Esercizi Completi di Chiusura per Unione e Intersezione #slidebadge("82")

#eserciziobox("Calcolo delle Chiusure sulle 3 Famiglie [Slide 82]", [
  Sia l'universo $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$. Per ciascuna delle seguenti famiglie, calcolare la chiusura rispetto all'unione e rispetto all'intersezione:
  + $cal(A)_1 = brace.l \{1, 2, 3\}, \{4, 5, 6\}, \{7, 8\}, \{9, 10\}, \{1, 4, 5\}, \{2, 6, 8\}, \{3, 5\}, \{1, 10\} brace.r$
  + $cal(A)_2 = brace.l \{1, 2\}, \{1, 3, 4\}, \{4, 5, 6\}, \{6, 7, 8\}, \{8, 9, 10\}, \{5, 8, 9\} brace.r$
  + $cal(A)_3 = brace.l \{1, 2\}, \{2, 3, 4\}, \{4, 5\}, \{5, 6\}, \{3, 8, 9\}, \{6, 9\}, \{7, 8\}, \{7, 10\} brace.r$
])

*Soluzione Dettagliata:*

*1) Famiglia $cal(A)_1$ ($m = 8$ blocchi):*
- *Chiusura rispetto all'intersezione $(cal(A)_1)_inter$:*
  Calcoliamo tutte le intersezioni tra coppie e loro successive iterazioni:
  - $\{1, 2, 3\} inter \{1, 4, 5\} = \{1\}$; $\{1, 2, 3\} inter \{2, 6, 8\} = \{2\}$; $\{1, 2, 3\} inter \{3, 5\} = \{3\}$;
  - $\{4, 5, 6\} inter \{1, 4, 5\} = \{4, 5\}$; $\{4, 5, 6\} inter \{3, 5\} = \{5\}$; $\{4, 5, 6\} inter \{2, 6, 8\} = \{6\}$;
  - $\{7, 8\} inter \{2, 6, 8\} = \{8\}$; $\{9, 10\} inter \{1, 10\} = \{10\}$;
  - Intersezioni disgiunte (es. $\{7, 8\} inter \{9, 10\} = emptyset$).
  Generando tutti i sottoinsiemi stabili per intersezione otteniamo esattamente i seguenti *17 insiemi*:
  $ (cal(A)_1)_inter = brace.l emptyset, \{1\}, \{2\}, \{3\}, \{5\}, \{6\}, \{8\}, \{10\}, \{1, 10\}, \{3, 5\}, \{4, 5\}, \{7, 8\}, \{9, 10\}, \{1, 2, 3\}, \{1, 4, 5\}, \{2, 6, 8\}, \{4, 5, 6\} brace.r $
- *Chiusura rispetto all'unione $(cal(A)_1)_union$:*
  Iterando le unioni a partire dagli 8 blocchi di base (che contengono elementi che coprono tutti i numeri da 1 a 10), la combinazione genera un totale di *112 insiemi* distinti, includendo tutte le unioni di blocchi indipendenti fino all'universo totale $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$.

*2) Famiglia $cal(A)_2$ ($m = 6$ blocchi):*
- *Chiusura rispetto all'intersezione $(cal(A)_2)_inter$:*
  - $\{1, 2\} inter \{1, 3, 4\} = \{1\}$;
  - $\{1, 3, 4\} inter \{4, 5, 6\} = \{4\}$;
  - $\{4, 5, 6\} inter \{5, 8, 9\} = \{5\}$; $\{4, 5, 6\} inter \{6, 7, 8\} = \{6\}$;
  - $\{6, 7, 8\} inter \{8, 9, 10\} = \{8\}$; $\{8, 9, 10\} inter \{5, 8, 9\} = \{8, 9\}$;
  - Intersezioni vuote: $emptyset$.
  La famiglia chiusa per intersezione contiene esattamente *13 insiemi*:
  $ (cal(A)_2)_inter = brace.l emptyset, \{1\}, \{4\}, \{5\}, \{6\}, \{8\}, \{1, 2\}, \{8, 9\}, \{1, 3, 4\}, \{4, 5, 6\}, \{5, 8, 9\}, \{6, 7, 8\}, \{8, 9, 10\} brace.r $
- *Chiusura rispetto all'unione $(cal(A)_2)_union$:*
  Genera per iterazione di unioni successive esattamente *51 insiemi* distinti, terminando con l'unione totale $\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\} = U$.

*3) Famiglia $cal(A)_3$ ($m = 8$ blocchi):*
- *Chiusura rispetto all'intersezione $(cal(A)_3)_inter$:*
  Genera i singoletti $\{2\}, \{3\}, \{4\}, \{5\}, \{6\}, \{7\}, \{8\}, \{9\}$ tramite intersezioni a coppie (es. $\{1, 2\} inter \{2, 3, 4\} = \{2\}$, $\{4, 5\} inter \{5, 6\} = \{5\}$, $\{5, 6\} inter \{6, 9\} = \{6\}$, ecc.) e l'insieme vuoto $emptyset$.
  Contiene complessivamente *17 insiemi*:
  $ (cal(A)_3)_inter = brace.l emptyset, \{2\}, \{3\}, \{4\}, \{5\}, \{6\}, \{7\}, \{8\}, \{9\}, \{1, 2\}, \{4, 5\}, \{5, 6\}, \{6, 9\}, \{7, 8\}, \{7, 10\}, \{2, 3, 4\}, \{3, 8, 9\} brace.r $
- *Chiusura rispetto all'unione $(cal(A)_3)_union$:*
  Genera esattamente *135 insiemi* distinti, inclusa l'unione globale $U$.

== 2.7 Partizioni, Prodotto Cartesiano e Paradossi #slidebadge("83–91")

=== Partizioni di un Insieme #slidebadge("83")

*In parole semplici:*
Fare una partizione significa fare a fette un insieme in modo perfetto: ogni elemento finisce in una e una sola fetta, nessuna fetta è vuota, e rimettendo insieme tutte le fette si ricostruisce l'intero insieme di partenza.

#defbox("Definizione Assiomatica di Partizione [Slide 83]", [
  Sia $U$ un insieme non vuoto. Una famiglia di insiemi $cal(F)$ è una *partizione* di $U$ se i suoi elementi (detti *parti*, *classi* o *blocchi* della partizione) "coprono" $U$ senza alcuna sovrapposizione. Formalmente devono valere 3 condizioni:
  + *Blocchi non vuoti:* Per ogni $X in cal(F)$, $X subset.eq U$ e $X != emptyset$.
  + *Copertura totale:* L'unione di tutti i blocchi coincide con l'intero universo:
    $ union.big_(X in cal(F)) X = U $
  + *Disgiunzione a due a due:* Per ogni coppia di blocchi distinti $X, Y in cal(F)$ con $X != Y$:
    $ X inter Y = emptyset $
])

*Esempio delle slide [Slide 83]:*
Sia $U = \{1, 2, 3, dots, 12\}$ l'insieme che rappresenta i dodici mesi dell'anno.
Definiamo la famiglia $cal(F) = \{B_1, B_2, B_3\}$ dove:
- $B_1 = \{1, 3, 5, 7, 8, 10, 12\}$: mesi con 31 giorni;
- $B_2 = \{2\}$: mese con meno di 30 giorni (Febbraio);
- $B_3 = \{4, 6, 9, 11\}$: mesi con 30 giorni.
$cal(F)$ è una partizione legittima di $U$: ogni mese appartiene a una sola classe di durata, nessun blocco è vuoto e la loro unione restituisce tutti i 12 mesi.

=== Coppie Ordinate e Prodotto Cartesiano #slidebadge("84–87")

#defbox("Definizione di Coppia Ordinata [Slide 84]", [
  Dati due elementi $x$ e $y$ (non necessariamente distinti), chiamiamo *coppia ordinata*, indicata con $(x, y)$, la struttura in cui il primo elemento è $x$ e il secondo è $y$.
  - *Proprietà fondamentale di uguaglianza:*
    $ (x, y) = (x', y') quad arrow.l.r.double quad x = x' quad upright("e") quad y = y' $
  - Di conseguenza, in generale $(x, y) != (y, x)$ (l'ordine è vincolante), a meno che $x = y$.
  - *Caveat:* La coppia ordinata $(x, y)$ è profondamente diversa dall'insieme $\{x, y\}$; infatti per l'estensionalità $\{x, y\} = \{y, x\}$, mentre $(x, y) != (y, x)$.
])

#defbox("Definizione di Insieme Prodotto (Prodotto Cartesiano) [Slide 85]", [
  Siano dati due insiemi non vuoti $A$ e $B$. L'*insieme prodotto* di $A$ per $B$ (o *prodotto cartesiano*), denotato con $A times B$, è l'insieme di tutte le coppie ordinate $(x, y)$ con $x in A$ e $y in B$:
  $ A times B = brace.l (x, y) : x in A upright(" e ") y in B brace.r $
  - *Cardinalità del prodotto:* Per insiemi finiti:
    $ |A times B| = |A| dot |B| $
])

*Esempi delle slide [Slide 86–87]:*
- *Piano cartesiano [Slide 86]:* Il piano geometrico euclideo è il prodotto cartesiano della retta reale per se stessa: $RR times RR = RR^2$. Ogni punto sul piano è univocamente specificato dalla coppia ordinata di coordinate reali $(x, y)$.
- *Terne e n-uple ordinate [Slide 87]:* Dati tre insiemi $A, B, C$, il loro prodotto $A times B times C$ è l'insieme delle terne ordinate $(x, y, z)$ con $x in A, y in B, z in C$.
  In generale, per $n$ insiemi $A_1, dots, A_n$, si definisce il prodotto cartesiano come l'insieme delle *$n$-uple ordinate* $(x_1, x_2, dots, x_n)$. Ad esempio, $RR^n$ è lo spazio euclideo $n$-dimensionale dei vettori reali a $n$ componenti.

=== I Paradossi della Teoria Ingenua: Il Paradosso di Russell #slidebadge("88–91")

*In parole semplici:*
All'inizio del Novecento i matematici speravano di poter definire qualsiasi insieme semplicemente inventando una proprietà a parole. Bertrand Russell fece crollare questa illusione dimostrando che, senza regole ferree, si arriva a contraddizioni logiche insolubili (come chiedersi se il barbiere che rade tutti e soli coloro che non si radono da soli rade se stesso).

#defbox("Il Paradosso di Bertrand Russell (1901) [Slide 88–90]", [
  - Agli inizi del XX secolo si teorizzava di fondare l'intero edificio della matematica sulla teoria intuitiva degli insiemi.
  - Nella teoria ingenua, la maggior parte degli insiemi non appartiene a se stessa (es. l'insieme dei numeri interi $ZZ$ non è un numero intero, quindi $ZZ in.not ZZ$). Tuttavia si possono concepire insiemi che sembrano appartenere a se stessi (es. l'insieme di tutti gli insiemi infiniti è esso stesso infinito, dunque apparterrebbe a se stesso).
  - Assumendo che *qualsiasi proprietà* possa legittimamente definire un insieme (Principio di Comprensione Illimitata), consideriamo la proprietà: "essere un insieme che non appartiene a se stesso".
  - Definiamo l'insieme di Russell $S$ [Slide 89]:
    $ S = brace.l A : A upright(" è un insieme, e ") A in.not A brace.r $
  - *La Domanda Fatale [Slide 90]:*
    $ S in S upright(" ???") $
    - Se rispondiamo *SÌ* ($S in S$): allora $S$ possiede la proprietà che caratterizza i suoi elementi, e dunque dalla definizione di $S$ dobbiamo dedurre che $S in.not S$ (Contraddizione!).
    - Se rispondiamo *NO* ($S in.not S$): allora $S$ soddisfa la condizione per appartenere a $S$, e dunque dobbiamo dedurre che $S in S$ (Contraddizione!).
  Entrambe le risposte generano una contraddizione formale insanabile:
  $ S in S quad arrow.l.r.double quad S in.not S $
])

=== Come Evitare la Contraddizione? La Soluzione Assiomatica #slidebadge("91")

#thmbox("Risoluzione del Paradosso di Russell: Assioma di Separazione [Slide 91]", [
  Per scongiurare il paradosso, la teoria assiomatica di Zermelo-Fraenkel impone che la definizione di un insieme mediante un predicato debba *necessariamente specificare un insieme universo di riferimento già noto e precedentemente costruito*:
  $ S = brace.l A : A subset.eq U and A in.not A brace.r $
  - In questo assetto formale, la deduzione non produce più una contraddizione logica, ma dimostra rigorosamente per assurdo che:
    $ S cancel(subset.eq) U $
  - *Conseguenza matematica fondamentale:* Non esiste l'insieme di tutti gli insiemi (l'Universo Assoluto $V$), poiché se esistesse, applicando la separazione su di esso ricadremmo nel paradosso di Russell. L'insieme delle parti $cal(P)(U)$ non incorre in questo problema poiché la sua esistenza è garantita da uno specifico assioma costruttivo indipendente.
])

#riepilogo([
  - Un insieme è una collezione ben definita caratterizzata unicamente dal suo contenuto (Assioma di Estensionalità). Ordine e ripetizioni non contano.
  - Due insiemi sono uguali ($A = B$) se e solo se $A subset.eq B$ e $B subset.eq A$.
  - L'insieme delle parti $cal(P)(T)$ contiene tutti i $2^n$ sottoinsiemi di $T$. Vale $cal(P)(A inter B) = cal(P)(A) inter cal(P)(B)$, ma $cal(P)(A union B) supset cal(P)(A) union cal(P)(B)$.
  - Una partizione di $U$ suddivide l'insieme in blocchi non vuoti, disgiunti a coppie, la cui unione è $U$.
  - Il paradosso di Russell dimostra che il principio di comprensione ingenua è contraddittorio; nella teoria ZF si evita imponendo che ogni proprietà selezioni elementi all'interno di un insieme già esistente ($S cancel(subset.eq) U$).
])
