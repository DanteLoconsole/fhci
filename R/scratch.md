
# Testing parameters
- 20 participants
-> 10 in group A
-> 10 in group B

Each person uses the tool twice (the running & at-end versie)
-> 40 data points (20 for at end, 20 for running)

- Within subjects
- Counterbalanced

Tests
- Paired t-test (or Wilcoxon signed-rank if not normal) 
-> [THEORY] https://www.r-tutor.com/elementary-statistics/non-parametric-methods/wilcoxon-signed-rank-test
-> [R_DOCS] https://www.rdocumentation.org/packages/stats/versions/3.6.2/topics/wilcox.test

---

# Data
-> *what* is the data?

[QUESTIONNAIRE] Likert scale -> Ordinal data (start from slide 24 for explanation)

## 3 things we can group by and redo the analysis? though we won't have a lot of participants per group
[BUDGET] -> interval data (kinda like a control variable ig? idk if we need it for our analysis)
[AGE] -> interval data (also a control variable ig? same story as budget)
[GROUP] -> can do analysis per group, and what do we expect? that the group that sees the static first would then rate the live higher (or vice versa)?
~~~> I guess dat we een algemene analyse kunnen doen, en dan grouped per budget en grouped per age? Though gaan we niet genoeg datapunten hebben daarvoor tbh 
---> NOTE DE MINIMA VOOR WILCOXON. UITGELEGD IN DRAFT.R COMMENTS


Only data in the final form? 
-> 2 questionnairess (1 after each version)
-> Likert 1-7 about how much you like the one you just used basically
~~~> compare those scores of the 2 questionnaires with each other.
-----> quantitative data 
-----> quantitative data comparison, comparing Likert Scores

Mock questions (1-7 Likert):
- I understand why this gift was recommended to me
- I am satisfied with the explanation provided
- I am satisfied with the gift I was recommended