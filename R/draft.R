###################################################################################
# - 2 independent groups
#   - group 1: live,   then static
#   - group 2: static, then live
# - not necessarily same sample size
# - score comparison per concept & as average of entire questionnaire
#
#  Concrete expectation (a.i., expected difference in scores between the 2 groups): 
#  -> this would be 2-sample wilcoxon 
#  
#  Or is the comparison between the live answers and static answers for the merged group, and this just helps with order effects? How do we show this order effect thing?
#  -> this would be 1-sample wilcoxon
#
#
###################################################################################
print("implement me!")

install.packages("readxl")
library(readxl)

df <- read_excel("testdata.xlsx")

# get n'th row or m'th col. (1-indexed)
col2 <- df[2]
row2 <- df[2,]
# df[1,2:4] <- gets first row (row = 1 respondents data), columns 2:4 inclusive (so 3 answers)

#####
# TODO: make this work with an .xlsx format once we have one. 
# x <- c(1.83,  0.50,  1.62,  2.48, 1.68, 1.88, 1.55, 3.06, 1.30) :: creates vector x with 9 elements
#####

# Mock questions (1-7 Likert):
# 1. I understand why this gift was recommended to me
# 2. I am satisfied with the explanation provided
# 3. I am satisfied with the gift I was recommended

############################ MERGED #################################
# MERGED GROUP - live vs. static as 1 big group
## p-value appears to converge e.g. to 0.125 for V = 6 (3 participants)
qLive   <- c(6.05, 5.7, 4.80, 6.2) # average score for questionnaire for all c.size() == 4 participants
qStatic <- c(2.02, 4.2, 0.95, 2.1)

# 8 row averages for questions A (q1A to q5A) and for questionsB (q1B to q5B)
avg_A <- rowMeans(df[1:8, 2:6])
avg_B <- rowMeans(df[1:8, 7:11])

######################### Sloppy botty
# The p-value hits 0.0625 because with only 4 paired observations, (i.e., there is a minimum for 1-sample based on #participants)
# that is the mathematical minimum p-value possible for an exact Wilcoxon signed-rank test—even 
# when every single difference goes in the same direction. 3

# For a single-sample (i.e., paired) Wilcoxon signed-rank test, 
# you need:
#   - a minimum of 6 participants for a two-tailed test (p = 0.03125) 
#   - 5 participants for a one-tailed test              (p = 0.03125)

# a t-test can mathematically reach p < 0.05 with as few as n = 2 participants (df = 1) 
# for both one- and two-tailed tests, because it uses a continuous distribution rather than discrete rank combinations.

# H1: qLive > qStatic (i.e., live version would be received more favorably)
r1 <- wilcox.test(qLive, qStatic, paired = TRUE, alternative = "greater") #1-sample
r2 <- wilcox.test(avg_A, avg_B, paired = TRUE, alternative = "greater") #1-sample


print("================================r1===============================")
print(r1)

print("================================r2===============================")
print(r2)


#V = 30.5 is the sum of the signed ranks assigned to the positive differences (avg_A - avg_B > 0), where tied absolute differences receive average (mid) ranks.