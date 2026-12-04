if(!require('stats')) {
  install.packages('stats')
  library('stats')
}

require(graphics)
###########################################################
##                      One-sample test.                  #
###########################################################
## Hamilton depression scale factor measurements in 9 patients with
##  mixed anxiety and depression, taken at the first (x) and second
##  (y) visit after initiation of a therapy (administration of a
##  tranquilizer).

# SAME 9 patients in the same order. i.e., patientX = x[i] = y[i]
x <- c(1.83,  0.50,  1.62,  2.48, 1.68, 1.88, 1.55, 3.06, 1.30) # first visit
y <- c(0.878, 0.647, 0.598, 2.05, 1.06, 1.29, 1.06, 3.14, 1.29) # second visit

wilcox.test(x, y, paired = TRUE, alternative = "greater")
wilcox.test(y - x, alternative = "less")    # The same.
wilcox.test(y - x, alternative = "less",
            exact = FALSE, correct = FALSE) # H&W large sample
                                            # approximation

# ↑ we should not need to use this~

###########################################################
##                      Two-sample test.                  #
###########################################################

#######################
# A two-sample Wilcoxon test (also called the Mann–Whitney U test or Wilcoxon rank-sum test) 
# is a non-parametric test that compares two INDEPENDENT groups to see if their values tend to be higher or lower in one group than the other.
#######################

## X -> Permeability constants of the human chorioamnion (a placental membrane) at term (x) 
#  Y -> and between 12 to 26 weeks gestational age (y).  

#   The alternative of interest is greater permeability
#   of the human chorioamnion for the term pregnancy.


# Different patients in x and y. That is the difference between two-sample and one-sample
### Can do this for every concept, and then a total average score of the entire questionnaire.
x <- c(0.80, 0.83, 1.89, 1.04, 1.45, 1.38, 1.91, 1.64, 0.73, 1.46)
y <- c(1.15, 0.88, 0.90, 0.74, 1.21)


# H1: x > y. H0: x <= y
wilcox.test(x, y, alternative = "g")        # Alternative = "g" (greater) means your research hypothesis is that x is greater than y. X > Y.

# Changes how p-val is calculated. In modern data analysis, you should not use exact = FALSE, correct = FALSE.
wilcox.test(x, y, alternative = "greater",
            exact = FALSE, correct = FALSE) # H&W large sample
                                            # approximation

# ??
wilcox.test(rnorm(10), rnorm(10, 2), conf.int = TRUE)

# Extracting p-value
res <- wilcox.test(x, y, alternative = "g")
#res$p.value  # ← extracts p.value, can be used in terminal

#############################################

## Formula interface.
#boxplot(Ozone ~ Month, data = airquality)
wilcox.test(Ozone ~ Month, data = airquality,
            subset = Month %in% c(5, 8))