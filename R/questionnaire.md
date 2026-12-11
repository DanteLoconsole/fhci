# Sources
- the pdfs in the same directory

---

# Question encoding (used in xlsx and R files)

## 1. *Explanation Satisfaction Scale for Explainable AI*
- q1: The explanation of the recommendation is satisfying
- q2: The explanation of the recommendation has sufficient detail.
- q3: The explanation seems complete.
- q4: The explanation is useful to my goals.
- q5: The explanation helps me know when I should trust and not trust the recommendation.


## 2. *A User-Centric Evaluation Framework for Recommender Systems*
// Page 161 table 2

// De vragen hier kunnen wel impliciet aangeven welke ze beter vinden
// maar zijn niet direct over de uitleg zelf, maar over het systeem

/*

NOTE: deze 15 regels duiden op de vragen gerelateerd aan 15 aparte constructs in de paper~

Eigen mening:
-  1. niet relevant
-  2. niet relevant
-  3. niet relevant
-  4. niet relevant
-  5. Relevant
-  6. maybe? Relevant als we het zien als of de uitleg omvattend genoeg was. En we verwachten dan hogere information sufficiency voor de intermediate uitleg versie
-  7. niet relevant
-  8. niet relevant
-  9. niet relevant
- 10. Relevant. Zelfde als 6 really.
- 11. niet relevant
- 12. maybe? impliciete band tussen satisfaction & aldaniet intermediate uitleg. -> tho dit kan geiinterpreteerd worden als een vraag over de UI of this-or-that system idpv the uitleg zelf
- 13. maybe? misschien is er meer confidence met intermediate uitleggen? We verwachten dan hogere confidence in de intermediate uitleg versie.
- 14. maybe? zien of use intentions verschillen tussen met en zonder intermediate uitleg. En we verwachten dan hogere use intentions voor de intermediate uitleg versie.
- 15. niet relevant 
*/ 

/**
VOORSTEL
**/

// 5
- q6: The recommender explains why the products are recommended to me.

// 6
- q7: The information provided for the recommended items is sufficient for me to make a purchase/download decision.

// 10
- q8: I understood why the items were recommended to me.

// 13 - 2 of thr 4 questions
- q9: I am convinced of the items recommended to me.
- q10: The recommender can be trusted.

// 14
- q11: I will use this recommender again.
- q12: I will use this recommender frequently.
- q13: I will tell my friends about this recommender.
// ↑ q13 is dom as shit imo maar dan hebben we ze alle 3

---

Meeasured using a 7-point Likert Scale
