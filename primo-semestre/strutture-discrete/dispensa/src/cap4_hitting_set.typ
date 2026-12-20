// cap4_hitting_set.typ - Capitolo 4: Il Problema dell'Hitting Set (Slide 120–129)
#import "template.typ": *

= Capitolo 4: Il Problema dell'Hitting Set #slidebadge("120–129")

== 4.1 Definizione di Hitting Set, Minimale e Minimo #slidebadge("120–122")

*In parole semplici:*
Immaginiamo di avere diversi gruppi di persone o comitati: vogliamo selezionare una delegazione di individui il più piccola possibile tale che *ogni comitato contenga almeno un membro della delegazione*. In matematica discreta e informatica teorica, questo problema prende il nome di *Hitting Set* (insieme che "colpisce" o interseca tutti i sottoinsiemi assegnati).

#defbox("Definizione di Hitting Set (HS) [Slide 121]", [
  Siano $U$ un insieme finito non vuoto, $H subset.eq U$, e sia $cal(A)$ una famiglia di sottoinsiemi di $U$ tutti diversi dall'insieme vuoto ($forall A in cal(A), A != emptyset$).
  Diciamo che $H$ è un *Hitting Set (HS)* per la famiglia $cal(A)$ se e solo se *interseca ogni insieme di $cal(A)$*:
  $ (forall A in cal(A)) quad paren(A inter H != emptyset) $
])

*Esempio fondamentale delle slide [Slide 121]:*
Sia l'universo $U = \{a, b, c, d, e\}$ e sia la famiglia:
$ cal(A) = brace.l \{a, b, c\}, \{a, d, e\}, \{b, c, d\}, \{c, d, e\} brace.r $
- L'insieme $H_1 = \{a, b, c\}$ è un HS per $cal(A)$, poiché:
  $\{a, b, c\} inter H_1 != emptyset$, $\{a, d, e\} inter H_1 = \{a\} != emptyset$, $\{b, c, d\} inter H_1 = \{b, c\} != emptyset$, $\{c, d, e\} inter H_1 = \{c\} != emptyset$.
- L'insieme $H_2 = \{b, c\}$ *non è un HS*, poiché non interseca $\{a, d, e\}$ ($\{a, d, e\} inter \{b, c\} = emptyset$).
- L'insieme $H_3 = \{d, e\}$ *non è un HS*, poiché non interseca $\{a, b, c\}$.

=== Hitting Set Minimale vs Hitting Set Minimo #slidebadge("122")

#defbox("Definizione di HS Minimale e Minimo [Slide 122]", [
  Sia $H subset.eq U$ un Hitting Set per $cal(A)$:
  + *Hitting Set Minimale:* $H$ si dice *minimale* se nessun elemento può essere rimosso da esso senza fargli perdere la proprietà di essere un hitting set:
    $ (forall x in H) quad paren(H without \{x\} upright(" non è un Hitting Set per ") cal(A)) $
  + *Hitting Set Minimo:* $H$ si dice *minimo* se possiede la *minima cardinalità assoluta* tra tutti i possibili Hitting Set per $cal(A)$:
    $ |H| = min brace.l |K| : K upright(" è un Hitting Set per ") cal(A) brace.r $
])

#warnbox("Differenza Cruciale tra Minimale e Minimo [Slide 122]", [
  - *Minimo $arrow.r.double$ Minimale:* Qualunque hitting set minimo è banalmente minimale (se potessimo togliere un elemento, ne otterremmo uno più piccolo, contraddicendo la minimalità globale della cardinalità).
  - *Minimale $cancel(arrow.r.double)$ Minimo:* Un hitting set può essere *minimale* (non riducibile localmente) ma avere una cardinalità *strettamente maggiore* rispetto all'ottimo globale (minimo)!
])

*Esempio chiarificatore delle slide [Slide 122]:*
Nella famiglia precedente $cal(A) = \{\{a, b, c\}, \{a, d, e\}, \{b, c, d\}, \{c, d, e\}\}$:
- L'insieme $\{a, b, c\}$ è un HS, ma *non è minimale* perché possiamo rimuovere l'elemento $b$ ottenendo $\{a, c\}$, che è ancora un HS valido.
- L'insieme $\{a, c\}$ è *minimale* (né $\{a\}$ né $\{c\}$ da soli colpiscono tutti i 4 insiemi).
- Inoltre $\{a, c\}$ è anche *minimo*, visto che nessun singolo elemento dell'universo compare contemporaneamente in tutti e 4 gli insiemi di $cal(A)$ (quindi la minima cardinalità possibile è 2).

== 4.2 Complessità Computazionale: Forza Bruta ed Esplosione Esponenziale #slidebadge("123–124")

*In parole semplici:*
Perché l'Hitting Set è così importante per un informatico? Perché è uno dei problemi più difficili dell'informatica teorica: per risolverlo all'ottimo con la forza bruta su istanze appena realistiche servirebbero miliardi di anni di calcolo, rendendo indispensabile l'uso di algoritmi intelligenti e approssimati.

#defbox("L'Algoritmo Esaustivo (Forza Bruta) [Slide 123]", [
  Il problema di trovare un HS minimo è algoritmicamente risolvibile per enumerazione: basta esaminare tutti i possibili sottoinsiemi non vuoti dell'universo $U$, partendo da quelli di cardinalità 1, poi 2, fino a $|U|$, e fermarsi non appena se ne trova uno che interseca tutti i blocchi di $cal(A)$.
  - *Il costo:* Il numero di sottoinsiemi non vuoti da verificare è:
    $ 2^(|U|) - 1 $
  - Il tempo di calcolo cresce in modo *esponenziale* rispetto alla dimensione dell'universo $|U|$.
])

=== Il Calcolo dell'Esplosione Combinatoria [Slide 123]

Cosa accade se consideriamo un insieme modesto con $|U| = 100$ elementi?
+ Il numero totale di sottoinsiemi da esaminare è dell'ordine di:
  $ 2^(100) approx 1.26 dot 10^(30) quad upright("operazioni") $
+ Supponiamo di avere a disposizione un supercomputer potentissimo in grado di verificare *1 miliardo ($10^9$) di sottoinsiemi al secondo*.
+ Il tempo necessario per completare l'esplorazione esaustiva sarebbe:
  $ (1.26 dot 10^(30)) / 10^9 = 1.26 dot 10^(21) quad upright("secondi") $
+ Convertiamo questa cifra spaventosa in unità temporali umane:
  - In ore: circa $3.5 dot 10^(17)$ ore;
  - In giorni: circa $1.45 dot 10^(16)$ giorni;
  - *In anni:* circa *$40.000$ miliardi di anni*! (L'età stimata dell'intero Universo è di soli 13.8 miliardi di anni).
È evidente che nessun calcolatore, presente o futuro, potrà mai risolvere il problema generale per forza bruta!

=== La Classe dei Problemi NP-Hard (Intrattabili) [Slide 124]

#defbox("Intrattabilità Computazionale [Slide 124]", [
  - *Possiamo fare di meglio?* Risposta: *Non si sa!* Nessuno al mondo sa se esista un algoritmo esatto e veloce per il caso generale (è il celeberrimo problema aperto del millennio: $P$ vs $upright("NP")$).
  - Il problema dell'HS minimo appartiene alla classe dei problemi *NP-hard* (o *computazionalmente intrattabili*): problemi per i quali non si conoscono algoritmi la cui complessità cresca in modo polinomiale ($O(n^k)$) anziché esponenziale.
  - *Strategia ingegneristica:* In pratica, per affrontare i problemi NP-hard si individuano *casi particolari semplificati* oppure si utilizzano *algoritmi euristici e di approssimazione* che trovano velocemente soluzioni buone (sub-ottime), anche se non perfette.
])

== 4.3 Casi Particolari ed Elementi Forzati #slidebadge("125")

#thmbox("Casi Particolari Notabili per HS Minimo [Slide 125]", [
  + *Famiglia di Insiemi Disgiunti a due a due:*
    Se gli insiemi della famiglia $cal(A)$ sono mutuamente disgiunti (ad esempio se $cal(A)$ è una partizione di $U$), allora per colpire ogni insieme dobbiamo *obbligatoriamente prelevare almeno un elemento da ciascun blocco*.
    In tal caso, un HS minimo si ottiene istantaneamente scegliendo un elemento a piacere da ciascun insieme di $cal(A)$, e la dimensione minima è esattamente:
    $ |H| = |cal(A)| $
  + *Insiemi Singoletto ed Elementi Obbligati:*
    Se la famiglia $cal(A)$ possiede $k$ insiemi singoletto distinti $\{x_1\}, \{x_2\}, dots, \{x_k\}$, ciascuno di tali elementi *deve obbligatoriamente appartenere a ogni singolo Hitting Set* (altrimenti l'intersezione col rispettivo singoletto risulterebbe vuota!).
])

*Esempio delle slide [Slide 125]:*
Sia $U = \{a, b, c, d, e\}$ e sia la famiglia:
$ cal(A) = brace.l \{a, b, c\}, \{a, d, e\}, \{c, d\}, \{c, d, e\}, \{d\}, \{e\} brace.r $
- Poiché nella famiglia sono presenti i singoletti $\{d\}$ ed $\{e\}$, gli elementi $d$ ed $e$ sono *obbligati* in qualunque HS: $\{d, e\} subset.eq H$.
- Verifichiamo quali insiemi di $cal(A)$ sono già coperti da $\{d, e\}$:
  - $\{a, d, e\}$ contiene $d$ ed $e$ ($checkmark$);
  - $\{c, d\}$ contiene $d$ ($checkmark$);
  - $\{c, d, e\}$ contiene $d$ ed $e$ ($checkmark$);
  - $\{d\}$ contiene $d$ ($checkmark$);
  - $\{e\}$ contiene $e$ ($checkmark$).
- Resta scoperto unicamente l'insieme $\{a, b, c\}$ (poiché $\{a, b, c\} inter \{d, e\} = emptyset$).
- Per coprire anche $\{a, b, c\}$ con il minor numero di elementi possibile, basta aggiungere un elemento appartenente a tale insieme (ad esempio $a$, oppure $b$, oppure $c$).
- *Conclusione:* Un Hitting Set minimo per questa famiglia è ad esempio $H = \{a, d, e\}$ (di cardinalità 3).
- *Nota:* L'insieme $\{d, e\}$ *non* è un HS, poiché non interseca $\{a, b, c\}$.

== 4.4 Algoritmi Golosi (Greedy) ed Esempio di Sub-Ottimalità #slidebadge("126–127")

*In parole semplici:*
L'approccio "ingordo" (greedy) consiste nel prendere a ogni passaggio l'elemento che appare nel maggior numero di insiemi rimasti, sperando che una serie di scelte localmente vantaggiose porti alla soluzione globale migliore. Tuttavia, come spesso accade nella vita e negli algoritmi, la golosità immediata può condurre a una trappola!

#defbox("L'Algoritmo Euristico Goloso (Greedy) per HS [Slide 126]", [
  Per costruire una soluzione rapida ed efficiente:
  + Si conta la frequenza di comparsa di ciascun elemento di $U$ all'interno degli insiemi di $cal(A)$.
  + Si seleziona l'elemento $x_1 in U$ che compare nel *maggior numero di insiemi di $cal(A)$* (massima copertura locale) e lo si inserisce in $H$.
  + Si rimuovono da $cal(A)$ tutti gli insiemi coperti da $x_1$.
  + Tra gli insiemi rimasti scoperti, si seleziona l'elemento $x_2$ più frequente, e così via, iterando fino a quando tutti gli insiemi sono coperti.
])

=== L'Esempio Classico di Fallimento dell'Algoritmo Greedy #slidebadge("127")

Le slide presentano un controesempio magistrale che mostra come l'euristica golosa possa fallire l'ottimo globale:

Siano l'universo $U = \{a, b, c, d, e, f\}$ e la famiglia composta da 6 insiemi:
$ cal(A) = brace.l \{a, b, e\}, \{a, b, f\}, \{b, d\}, \{a, c, f\}, \{a, c, e\}, \{c, e, f\} brace.r $

*Passo 1: Comportamento dell'Algoritmo Greedy:*
- Contiamo la frequenza degli elementi negli insiemi di $cal(A)$:
  - L'elemento $a$ compare in *4 insiemi*: $\{a, b, e\}, \{a, b, f\}, \{a, c, f\}, \{a, c, e\}$.
  - L'elemento $b$ compare in 3 insiemi; $c$ in 3; $e$ in 3; $f$ in 3; $d$ in 1.
- Essendo l'elemento più frequente in assoluto, il greedy sceglie per primo *$x_1 = a$*.
- Rimuovendo i 4 insiemi coperti da $a$, rimangono scoperti esattamente 2 insiemi:
  $ \{b, d\} quad upright("e") quad \{c, e, f\} $
- Notiamo che questi due insiemi rimasti sono *disgiunti* ($\{b, d\} inter \{c, e, f\} = emptyset$).
- Per coprire entrambi, l'algoritmo è costretto a scegliere *almeno due ulteriori elementi* (ad esempio $d$ dal primo e $f$ dal secondo).
- L'algoritmo greedy costruisce quindi l'Hitting Set:
  $ H_(upright("greedy")) = \{a, d, f\} quad (|H_(upright("greedy"))| = 3) $
  (oppure $\{a, b, c\}$ che ha anch'esso cardinalità 3).

*Passo 2: La Soluzione Ottima Globale (Minima):*
- Osserviamo la struttura della famiglia: se scegliamo la coppia:
  $ H^* = \{b, c\} $
  - L'elemento $b$ copre: $\{a, b, e\}$, $\{a, b, f\}$, $\{b, d\}$ (i primi 3 insiemi);
  - L'elemento $c$ copre: $\{a, c, f\}$, $\{a, c, e\}$, $\{c, e, f\}$ (gli altri 3 insiemi).
- L'insieme $H^* = \{b, c\}$ copre *tutti e 6 gli insiemi di $cal(A)$* ed ha cardinalità:
  $ |H^*| = 2 $
- *Conclusione Fondamentale:* La soluzione ottima globale ha cardinalità 2, mentre l'algoritmo goloso ha restituito una soluzione di cardinalità 3.
  L'insieme $\{a, d, f\}$ è un HS *minimale*, ma *NON è minimo*! L'euristica greedy non garantisce l'ottimalità.

== 4.5 Esercizi Completi di Hitting Set Minimo #slidebadge("128")

#eserciziobox("Calcolo dell'Hitting Set Minimo sulle 3 Famiglie [Slide 128]", [
  Sia l'universo $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$. Per ciascuna delle tre famiglie seguenti, determinare un Hitting Set minimo e motivarne la cardinalità:
  + $cal(A)_1 = brace.l \{1, 2, 3\}, \{4, 5, 6\}, \{7, 8\}, \{9, 10\}, \{1, 4, 5\}, \{2, 6, 8\}, \{3, 5\}, \{1, 10\} brace.r$
  + $cal(A)_2 = brace.l \{1, 2\}, \{1, 3, 4\}, \{4, 5, 6\}, \{6, 7, 8\}, \{8, 9, 10\}, \{5, 8, 9\} brace.r$
  + $cal(A)_3 = brace.l \{1, 2\}, \{2, 3, 4\}, \{4, 5\}, \{5, 6\}, \{3, 8, 9\}, \{6, 9\}, \{7, 8\}, \{7, 10\} brace.r$
])

*Soluzione Esercizio 1 (Famiglia $cal(A)_1$):*
1. *Identificazione di una sotto-famiglia di blocchi disgiunti:*
   Osserviamo i seguenti 4 insiemi appartenenti a $cal(A)_1$:
   $ \{1, 2, 3\}, quad \{4, 5, 6\}, quad \{7, 8\}, quad \{9, 10\} $
   Questi 4 insiemi sono *a due a due completamente disgiunti*.
   Poiché ogni hitting set deve contenere almeno un elemento da ciascun insieme disgiunto, qualsiasi Hitting Set per $cal(A)_1$ deve avere cardinalità:
   $ |H| >= 4 $
2. *Costruzione di una soluzione di cardinalità 4:*
   Verifichiamo se esiste una scelta di 4 elementi che copre tutti gli 8 insiemi della famiglia:
   - Scegliamo $1$ per coprire $\{1, 2, 3\}$, $\{1, 4, 5\}$ e $\{1, 10\}$;
   - Scegliamo $5$ per coprire $\{4, 5, 6\}$, $\{1, 4, 5\}$ e $\{3, 5\}$;
   - Scegliamo $8$ per coprire $\{7, 8\}$ e $\{2, 6, 8\}$;
   - Scegliamo $9$ (oppure $10$) per coprire $\{9, 10\}$.
   L'insieme candidate $H = \{1, 5, 8, 9\}$ interseca:
   - $\{1, 2, 3\}$ (tramite 1); $\{4, 5, 6\}$ (tramite 5); $\{7, 8\}$ (tramite 8); $\{9, 10\}$ (tramite 9);
   - $\{1, 4, 5\}$ (tramite 1 e 5); $\{2, 6, 8\}$ (tramite 8); $\{3, 5\}$ (tramite 5); $\{1, 10\}$ (tramite 1).
   Tutti gli 8 insiemi sono coperti!
3. *Conclusione:* Poiché $|H| = 4$ e abbiamo dimostrato che non può esistere alcun HS con meno di 4 elementi, $H = \{1, 5, 8, 9\}$ è un *Hitting Set minimo* (soluzioni alternative minime equivalenti: $\{1, 5, 8, 10\}$ oppure $\{2, 5, 7, 10\}$).

*Soluzione Esercizio 2 (Famiglia $cal(A)_2$):*
1. *Limite inferiore (Lower Bound):*
   Consideriamo la terna di insiemi:
   $ \{1, 2\}, quad \{4, 5, 6\}, quad \{8, 9, 10\} $
   Questi 3 insiemi sono a due a due disgiunti: $\{1, 2\} inter \{4, 5, 6\} = emptyset$, $\{1, 2\} inter \{8, 9, 10\} = emptyset$, $\{4, 5, 6\} inter \{8, 9, 10\} = emptyset$.
   Dunque ogni Hitting Set deve contenere almeno 3 elementi: $|H| >= 3$.
2. *Costruzione di una soluzione di cardinalità 3:*
   - Scegliamo $1$ per coprire $\{1, 2\}$ e $\{1, 3, 4\}$;
   - Scegliamo $8$ per coprire $\{6, 7, 8\}$, $\{8, 9, 10\}$ e $\{5, 8, 9\}$;
   - Resta da coprire solo $\{4, 5, 6\}$: scegliendo l'elemento $4$ (oppure $5$, oppure $6$), tutti gli insiemi risultano coperti.
   Verifichiamo $H = \{1, 4, 8\}$:
   - $\{1, 2\}$ (tramite 1); $\{1, 3, 4\}$ (tramite 1 e 4); $\{4, 5, 6\}$ (tramite 4);
   - $\{6, 7, 8\}$ (tramite 8); $\{8, 9, 10\}$ (tramite 8); $\{5, 8, 9\}$ (tramite 8).
3. *Conclusione:* $H = \{1, 4, 8\}$ (oppure $\{1, 5, 8\}$, oppure $\{1, 6, 8\}$) è un *Hitting Set minimo* di cardinalità 3.

*Soluzione Esercizio 3 (Famiglia $cal(A)_3$):*
1. *Limite inferiore:*
   Consideriamo i seguenti 4 insiemi della famiglia:
   $ \{1, 2\}, quad \{4, 5\}, quad \{6, 9\}, quad \{7, 8\} $
   Questi 4 insiemi sono a due a due completamente disgiunti.
   Pertanto qualsiasi Hitting Set deve avere cardinalità:
   $ |H| >= 4 $
2. *Costruzione di una soluzione di cardinalità 4:*
   Verifichiamo se la selezione $H = \{2, 5, 7, 9\}$ copre l'intera famiglia:
   - $\{1, 2\}$ contiene $2$ ($checkmark$);
   - $\{2, 3, 4\}$ contiene $2$ ($checkmark$);
   - $\{4, 5\}$ contiene $5$ ($checkmark$);
   - $\{5, 6\}$ contiene $5$ ($checkmark$);
   - $\{3, 8, 9\}$ contiene $9$ ($checkmark$);
   - $\{6, 9\}$ contiene $9$ ($checkmark$);
   - $\{7, 8\}$ contiene $7$ ($checkmark$);
   - $\{7, 10\}$ contiene $7$ ($checkmark$).
   Tutti gli 8 insiemi della famiglia sono coperti!
3. *Conclusione:* $H = \{2, 5, 7, 9\}$ è un *Hitting Set minimo* di cardinalità 4.

== 4.6 Conclusione e Quadro Sinottico della Parte I #slidebadge("129")

Con lo studio dell'Hitting Set si conclude la prima parte del corso di *Strutture Discrete* del Prof. V. Cutello.
Abbiamo percorso il filo conduttore che unisce:
+ La *Logica Proposizionale*, che fornisce le regole formali del ragionamento e le forme normali CNF/DNF;
+ La *Teoria degli Insiemi*, che formalizza collezioni, cardinalità, operazioni booleane e chiusure algebriche;
+ Le *Relazioni e Funzioni*, che strutturano i legami di equivalenza (partizioni e quozienti) e d'ordine (poset ed estremi), insieme alle strutture dati informatiche;
+ Il problema combinatorio dell'*Hitting Set*, ponte ideale verso la teoria della complessità computazionale e la progettazione degli algoritmi.

#riepilogo([
  - Un Hitting Set $H subset.eq U$ interseca ogni insieme non vuoto di una famiglia $cal(A)$.
  - È minimale se nessun elemento può essere scartato; è minimo se ha la cardinalità assoluta più piccola.
  - Trovare l'HS minimo è un problema NP-hard: la forza bruta richiede $2^(|U|) - 1$ passi (miliardi di anni per $|U|=100$).
  - Se esistono $k$ blocchi disgiunti a due a due, la cardinalità minima è almeno $k$.
  - L'algoritmo goloso (greedy) sceglie l'elemento più frequente ma può produrre soluzioni sub-ottime (minimali ma non minime).
])
