# Practice — Machine Learning

## Q1 · NAT · 2 marks · Linear Regression & Regularization
Fit $y = \beta_0 + \beta_1 x$ by least squares to the points $(1, 2), (2, 3), (3, 5)$. What is $\beta_1$?

**Answer:** 1.5

**Solution:** $\bar x = 2$, $\bar y = 10/3$. $S_{xy} = (-1)(-4/3) + 0 + (1)(5/3) = 3$, $S_{xx} = 2$. $\beta_1 = 3/2$.

## Q2 · MCQ · 1 mark · Linear Regression & Regularization
Which regularizer is most likely to produce coefficients that are exactly zero?

- (A) L2 (ridge)
- (B) L1 (lasso)
- (C) Dropout
- (D) Early stopping

**Answer:** B

**Solution:** The L1 ball has corners on the axes, and the loss contours typically first touch it at a corner, where some coordinates are zero.

## Q3 · NAT · 2 marks · Decision Trees & Ensembles
A node has 8 examples: 6 positive and 2 negative. What is its entropy in bits? (Round to 3 decimals.)

**Answer:** 0.811

**Solution:** $-\frac{3}{4}\log_2\frac{3}{4} - \frac{1}{4}\log_2\frac{1}{4} = 0.75(0.415) + 0.25(2) = 0.311 + 0.5 = 0.811$.

## Q4 · MCQ · 2 marks · Bias–Variance, Cross-Validation & Metrics
Compared with 5-fold cross-validation, leave-one-out cross-validation gives an error estimate with

- (A) higher bias, lower variance
- (B) lower bias, higher variance
- (C) lower bias, lower variance
- (D) higher bias, higher variance

**Answer:** B

**Solution:** Each LOOCV model trains on $n - 1$ points, so the estimate is nearly unbiased. But the $n$ training sets overlap almost completely, so the fold errors are highly correlated and their average has high variance.

## Q5 · NAT · 1 mark · Support Vector Machines
A hard-margin linear SVM learns $w = (6, 8)$. What is the width of the margin?

**Answer:** 0.2

**Solution:** Margin $= 2 / \|w\| = 2 / 10 = 0.2$.

## Q6 · MSQ · 2 marks · Support Vector Machines
Which of the following are always valid (Mercer) kernels, given that $k_1$ and $k_2$ are valid kernels?

- (A) $k_1(x, z) + k_2(x, z)$
- (B) $k_1(x, z) \cdot k_2(x, z)$
- (C) $k_1(x, z) - k_2(x, z)$
- (D) $\exp(k_1(x, z))$

**Answer:** A, B, D

**Solution:** Sums and products (Schur product theorem) of PSD Gram matrices are PSD, and $\exp$ is a limit of polynomials with non-negative coefficients. A difference can have negative eigenvalues.

## Q7 · NAT · 2 marks · Clustering
1-D points 2, 4, 10, 12, 20 are clustered with k-means ($K = 2$), initial centroids 2 and 20. What is the final value of the larger centroid?

**Answer:** 16

**Solution:** First assignment: {2, 4, 10} and {12, 20} (10 is closer to 2). Means: 16/3 and 16. Reassigning changes nothing, so the larger centroid is 16.

## Q8 · NAT · 2 marks · PCA & Dimensionality Reduction
Centred 2-D data has covariance matrix $\begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$. What fraction of the total variance does the first principal component explain? (Round to 2 decimals.)

**Answer:** 0.67

**Solution:** Eigenvalues are 4 and 2. $4 / (4 + 2) = 0.667$.

## Q9 · NAT · 1 mark · Neural Networks & Backpropagation
A convolutional layer takes a $32 \times 32 \times 3$ input and has 10 filters of size $5 \times 5$ with biases. How many trainable parameters does it have?

**Answer:** 760

**Solution:** Each filter has $5 \cdot 5 \cdot 3 = 75$ weights + 1 bias. $10 \times 76 = 760$.

## Q10 · NAT · 2 marks · Logistic Regression, k-NN, Naive Bayes & LDA
TP = 40, FP = 10, FN = 20, TN = 30. What is the F1 score? (Round to 2 decimals.)

**Answer:** 0.73

**Solution:** Precision $= 40/50 = 0.8$, recall $= 40/60 = 0.667$. $F_1 = 2(0.8)(0.667)/(1.467) \approx 0.727$.
