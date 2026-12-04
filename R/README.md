# Wilcoxon test
Below is an explanation of Wilcoxon test theory and the practical implications examples.

---

## One-sample test
Assume you have `n` participants. In a one-sample test, you measure the same exact thing at 2 separate occasions with the same `n` participants.

I.e., you have 1 group, and you measure that same group twice. E.g. you take `n` patients and have them fill out a questionnaire before treatment, and then a questionnaire at some time fter treatment (right after, a week later...), and you compare the results.
 
↑ dit is volgens mij diegene die wij nodig hebben.

---

## Two-sample test

Asssume you have `n` participants. In a two-sample test, you divide your `n` participants into two disjunct groups A and B, and measure whether their values tend to be higher/lower in group A as opposed to group B.

I.e., You measure the same thing in both groups, but you can allocate your `n` participants into 2 groups depending on some aspect. E.g. all males in group A and all females in group B.


NOTE: the 2 groups do not *have* to be of the same size!
NOTE: also known as the "Mann-Whitney U test" or "Wilcoxon rank-sum test".

---

# Hypothesis
Onderzoeksvraag: Begrijpen gebruikers beter waarom een cadeau werd aanbevolen wanneer ze tijdens het beantwoorden van de vragen zien hoe de aanbevelingen veranderen, dan wanneer ze enkel het eindresultaat zien?

Hypothesen:
- `H0`: Er is geen verschil in begrip tussen beide groepen.
- `H1`: Deelnemers die de aanbevelingen live zien veranderen, begrijpen de aanbeveling beter.

---

# Q&A PROF omtrent statistics & de paper
QUESTION: Wij hebben die controlevariabelen zoals age en budget etc die als controlevariabelen zouden kunnen dienen, maar voor wilcoxon 1 sample test is het like minstens 6 participanten in een groep om een p-val onder 0.0625 te krijgen etc. En hoewel student-t test continu is dus werkt met 2 participanten in *theorie*, moeten wij dat dan forceren?

ANSWER VAN PROF: 
- student-t test usu. minstens 10 als echt geforceerde onderlimiet, dus niks forceren met jullie kleine participant sizes.

- Tis ok om in de paper te zeggen van we hadden zaken die als controle hadden kunnen dienen (budget, age, gender...) maar dat we niet genoeg participanten hadden om daar een meaningful analyse over te doen.

- ***DUS***: gewoon die wilcoxon one-sample test voor onze hypothese is genoeg data om in de paper te verwerken.