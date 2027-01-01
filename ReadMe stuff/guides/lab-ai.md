[Contents](../README.md) · [All examples](../starters/README.md)

# AI & Data Science · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Data preparation for learning](#data-preparation-for-learning) | [Standardising a numeric feature](#standardising-a-numeric-feature) · [Min-max scaling beyond the training range](#min-max-scaling-beyond-the-training-range) · [Median imputation for missing measurements](#median-imputation-for-missing-measurements) · [One-hot encoding with unseen categories](#one-hot-encoding-with-unseen-categories) · [Ordinal encoding for ordered labels](#ordinal-encoding-for-ordered-labels) · [Encoding time on a circle](#encoding-time-on-a-circle) · [Log transforms for skewed counts](#log-transforms-for-skewed-counts) · [Bucket boundaries for continuous values](#bucket-boundaries-for-continuous-values) |
| [Validation and data splits](#validation-and-data-splits) | [Reserving a final test set](#reserving-a-final-test-set) · [Stratifying a split by label](#stratifying-a-split-by-label) · [Keeping related samples together](#keeping-related-samples-together) · [Rolling forecast validation](#rolling-forecast-validation) · [Fitting preprocessing inside a fold](#fitting-preprocessing-inside-a-fold) · [Interpreting scores across folds](#interpreting-scores-across-folds) · [Learning curves and data needs](#learning-curves-and-data-needs) · [Deduplicating before evaluation](#deduplicating-before-evaluation) |
| [Classification decisions](#classification-decisions) | [Reading a confusion matrix](#reading-a-confusion-matrix) · [Precision and recall at a threshold](#precision-and-recall-at-a-threshold) · [Detecting misleading accuracy](#detecting-misleading-accuracy) · [F1 as a balance between two rates](#f1-as-a-balance-between-two-rates) · [Macro and weighted averages](#macro-and-weighted-averages) · [Checking probability calibration](#checking-probability-calibration) · [Abstaining on uncertain predictions](#abstaining-on-uncertain-predictions) · [Pairwise intuition for ROC AUC](#pairwise-intuition-for-roc-auc) |
| [Regression and forecasting](#regression-and-forecasting) | [Mean absolute error in everyday units](#mean-absolute-error-in-everyday-units) · [Root mean squared error and large misses](#root-mean-squared-error-and-large-misses) · [Signed residuals and forecast bias](#signed-residuals-and-forecast-bias) · [Interpreting negative R squared](#interpreting-negative-r-squared) · [Percentage error near zero](#percentage-error-near-zero) · [Seasonal naive baselines](#seasonal-naive-baselines) · [Prediction interval coverage](#prediction-interval-coverage) · [Quantile loss for uneven consequences](#quantile-loss-for-uneven-consequences) |
| [Grouping and nearest neighbours](#grouping-and-nearest-neighbours) | [Choosing a neighbour count](#choosing-a-neighbour-count) · [Distance-weighted neighbour voting](#distance-weighted-neighbour-voting) · [Radius-based neighbourhoods](#radius-based-neighbourhoods) · [Moving a cluster centre](#moving-a-cluster-centre) · [Inspecting the elbow in cluster cost](#inspecting-the-elbow-in-cluster-cost) · [Interpreting a silhouette score](#interpreting-a-silhouette-score) · [Density clusters and isolated points](#density-clusters-and-isolated-points) · [Cutting a hierarchical cluster tree](#cutting-a-hierarchical-cluster-tree) |
| [Retrieval quality](#retrieval-quality) | [Choosing how many results to retrieve](#choosing-how-many-results-to-retrieve) · [Reciprocal rank of the first good answer](#reciprocal-rank-of-the-first-good-answer) · [Average precision over several good matches](#average-precision-over-several-good-matches) · [Graded relevance and discounted gain](#graded-relevance-and-discounted-gain) · [Collapsing repeated documents in results](#collapsing-repeated-documents-in-results) · [Coverage of relevance judgements](#coverage-of-relevance-judgements) · [Recall of a candidate shortlist](#recall-of-a-candidate-shortlist) · [Comparing rankings query by query](#comparing-rankings-query-by-query) |
| [Context and grounded responses](#context-and-grounded-responses) | [Planning a context window](#planning-a-context-window) · [Locating citations beside claims](#locating-citations-beside-claims) · [Resolving conflicting source versions](#resolving-conflicting-source-versions) · [Checking whether all parts can be answered](#checking-whether-all-parts-can-be-answered) · [Rewriting follow-up questions for search](#rewriting-follow-up-questions-for-search) · [Keeping headings with extracted passages](#keeping-headings-with-extracted-passages) · [Building a compact conversation memory](#building-a-compact-conversation-memory) · [Verifying a numeric claim against a source](#verifying-a-numeric-claim-against-a-source) |
| [Tool-calling workflows](#tool-calling-workflows) | [Separating similar tool descriptions](#separating-similar-tool-descriptions) · [Repairing invalid tool arguments](#repairing-invalid-tool-arguments) · [Matching tool replies to their calls](#matching-tool-replies-to-their-calls) · [Sequencing dependent tool calls](#sequencing-dependent-tool-calls) · [Using structured tool results](#using-structured-tool-results) · [Reviewing a proposed action before execution](#reviewing-a-proposed-action-before-execution) · [Stopping a repeated tool loop](#stopping-a-repeated-tool-loop) · [Handling tool failures without false success](#handling-tool-failures-without-false-success) |
| [Generative model evaluations](#generative-model-evaluations) | [Writing a test case with a verifiable outcome](#writing-a-test-case-with-a-verifiable-outcome) · [Grading the resulting state of an agent task](#grading-the-resulting-state-of-an-agent-task) · [Defining a rubric with concrete anchors](#defining-a-rubric-with-concrete-anchors) · [Reversing pair order in comparative grading](#reversing-pair-order-in-comparative-grading) · [Success at least once versus every time](#success-at-least-once-versus-every-time) · [Separating model mistakes from test failures](#separating-model-mistakes-from-test-failures) · [Evaluating expected refusals and useful answers](#evaluating-expected-refusals-and-useful-answers) · [Finding the first failing step in an agent trace](#finding-the-first-failing-step-in-an-agent-trace) |
| [Model monitoring and cost](#model-monitoring-and-cost) | [Separating first-token delay from generation speed](#separating-first-token-delay-from-generation-speed) · [Estimating a model request budget](#estimating-a-model-request-budget) · [Input distribution drift](#input-distribution-drift) · [Training and serving skew](#training-and-serving-skew) · [Delayed outcome labels](#delayed-outcome-labels) · [Quality checks by traffic segment](#quality-checks-by-traffic-segment) · [Comparing a model in shadow mode](#comparing-a-model-in-shadow-mode) · [Cost per successful task](#cost-per-successful-task) |

## Data preparation for learning

### Standardising a numeric feature

**Handbook skill** · Compare values from different scales in units of typical variation.

**How it works** · A number like 70 tells you little until you know what is usual. Subtracting the training average and dividing by the training spread shows how far a reading sits from the centre.

**Technical detail** · Fit StandardScaler on the training split and reuse it for new samples. Treat a feature with zero spread as a special case.

**Example** · A greenhouse model compares humidity readings around a training average of 60.

**Verify** · At 70 with a spread of 5 the score should be 2. At 60 the result must be zero for either spread.

**Find it** · How do I put large and small measurements on a common scale?

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/standardising-a-numeric-feature) · [Commands and code](../starters/lab-ai-01.md#standardising-a-numeric-feature) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/standardising-a-numeric-feature/SKILL.md) · [scikit-learn · Standard scaling](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html) · [↑ Contents](#contents)

### Min-max scaling beyond the training range

**Handbook skill** · See why a scaled value can go above one after launch.

**How it works** · A model trained on packages weighing two to twelve units maps that interval to zero through one. New packages can fall outside the original limits.

**Technical detail** · Store training bounds with the model. If the next step requires a bounded number, clip explicitly and record how often this happens.

**Example** · A new parcel is heavier than any parcel in the sample.

**Verify** · A weight of 15 maps to 1.3 before clipping and 1 after clipping. Confirm the stored training bounds remain unchanged.

**Find it** · Why does my normalised value go over 1?

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/min-max-scaling-beyond-the-training-range) · [Commands and code](../starters/lab-ai-01.md#min-max-scaling-beyond-the-training-range) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/min-max-scaling-beyond-the-training-range/SKILL.md) · [scikit-learn · Min-max scaling](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MinMaxScaler.html) · [↑ Contents](#contents)

### Median imputation for missing measurements

**Handbook skill** · Replace an absent reading with a typical training value while preserving real zeroes.

**How it works** · A failed sensor can leave an empty spot. The middle value of the available training readings resists a single unusually high measurement better than their average.

**Technical detail** · Compute the median only from observed training values and apply it to missing input. Define a fallback if the entire training column is absent.

**Example** · A bike counter sometimes goes offline overnight.

**Verify** · With readings 1, 2, 4, 6 and 100 the median stays at 4. A recorded zero must still be zero.

**Find it** · One large number makes my missing value replacement too high.

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/median-imputation-for-missing-measurements) · [Commands and code](../starters/lab-ai-01.md#median-imputation-for-missing-measurements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/median-imputation-for-missing-measurements/SKILL.md) · [scikit-learn · Filling missing values](https://scikit-learn.org/stable/modules/generated/sklearn.impute.SimpleImputer.html) · [↑ Contents](#contents)

### One-hot encoding with unseen categories

**Handbook skill** · Turn labels into separate switches while keeping the feature order stable.

**How it works** · A colour has no natural rank. Using one switch per trained colour avoids inventing a distance between red, blue and gold. A new colour needs a deliberate policy.

**Technical detail** · Fit OneHotEncoder on training labels. For handle_unknown set to ignore, monitor all-zero groups and avoid confusing them with a dropped baseline.

**Example** · A catalogue adds teal to a range that previously had three colours.

**Verify** · The output must stay three columns wide. Teal should leave all switches off under this policy.

**Find it** · My model breaks when a new category appears in the app.

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/one-hot-encoding-with-unseen-categories) · [Commands and code](../starters/lab-ai-01.md#one-hot-encoding-with-unseen-categories) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/one-hot-encoding-with-unseen-categories/SKILL.md) · [scikit-learn · Handling unknown categories](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html) · [↑ Contents](#contents)

### Ordinal encoding for ordered labels

**Handbook skill** · Represent a known sequence without relying on alphabetical sorting.

**How it works** · A level called advanced comes before beginner in a dictionary. A model that uses order should receive the progression agreed by the people who designed the course.

**Technical detail** · Pass an explicit category order to OrdinalEncoder. Test unknown levels and avoid assuming equal numerical spacing unless the model needs that assumption.

**Example** · A learning app groups lessons into three difficulty levels.

**Verify** · Course order must map Beginner to 0, Intermediate to 1 and Advanced to 2, regardless of input row order.

**Find it** · My difficulty levels end up sorted in the wrong order.

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordinal-encoding-for-ordered-labels) · [Commands and code](../starters/lab-ai-01.md#ordinal-encoding-for-ordered-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordinal-encoding-for-ordered-labels/SKILL.md) · [scikit-learn · Ordered categories](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OrdinalEncoder.html) · [↑ Contents](#contents)

### Encoding time on a circle

**Handbook skill** · Keep midnight close to the hour before it in a model’s inputs.

**How it works** · Clock hours wrap around. A pair of coordinates on a circle keeps 23 and 0 close together even though their ordinary numeric difference is large.

**Technical detail** · Map each hour to sine and cosine of two times pi times the hour divided by 24. Store both coordinates so opposite times remain distinguishable.

**Example** · A radio station groups shows near the midnight slot.

**Verify** · Hours 1 and 23 should be equally far from midnight on the clock and have opposite sine coordinates.

**Find it** · How can a model understand that 11 PM is near midnight?

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/encoding-time-on-a-circle) · [Commands and code](../starters/lab-ai-01.md#encoding-time-on-a-circle) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/encoding-time-on-a-circle/SKILL.md) · [scikit-learn · Preprocessing](https://scikit-learn.org/stable/modules/preprocessing.html) · [↑ Contents](#contents)

### Log transforms for skewed counts

**Handbook skill** · Reduce the visual and numerical dominance of very large counts.

**How it works** · A few popular clips can reach thousands of views while most get ten. A logarithm compresses large gaps and makes smaller differences easier to inspect.

**Technical detail** · Use log1p for nonnegative counts to keep zero defined. Retain units and use expm1 if a transformed quantity needs conversion back.

**Example** · A video library wants to compare reach across small and large channels.

**Verify** · A count of zero must map to zero. The transformed values should keep the same order as the raw counts.

**Find it** · One huge view count hides all the small ones in my data.

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/log-transforms-for-skewed-counts) · [Commands and code](../starters/lab-ai-01.md#log-transforms-for-skewed-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/log-transforms-for-skewed-counts/SKILL.md) · [scikit-learn · Preprocessing](https://scikit-learn.org/stable/modules/preprocessing.html) · [↑ Contents](#contents)

### Bucket boundaries for continuous values

**Handbook skill** · Make ranges predictable when an input lands exactly on the edge.

**How it works** · When two ranges both include ten, the same session could receive two labels. An explicit lower-inclusive and upper-exclusive convention removes the ambiguity.

**Technical detail** · Store ordered cut points. Use a consistent search rule in training and serving and test values on either side of each boundary.

**Example** · A reading app labels sessions as short, regular or long.

**Verify** · Exactly ten minutes belongs to Regular with the 10 and 30 cut points. Exactly 30 belongs to Long.

**Find it** · Which bucket does a number on the boundary belong to?

**Workshop** · lab-ai-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/bucket-boundaries-for-continuous-values) · [Commands and code](../starters/lab-ai-01.md#bucket-boundaries-for-continuous-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/bucket-boundaries-for-continuous-values/SKILL.md) · [scikit-learn · Binning continuous features](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.KBinsDiscretizer.html) · [↑ Contents](#contents)

## Validation and data splits

### Reserving a final test set

**Handbook skill** · Keep a final group of examples untouched until your design is settled.

**How it works** · Trying different settings on a test set teaches you which settings suit that particular sample. A separate validation group gives you somewhere to experiment before the final check.

**Technical detail** · Split by stable example IDs. Tune using the validation split, freeze your choices and use the reserved set for final reporting.

**Example** · A postcard sorter has 500 labelled cards available for development.

**Verify** · With a 20 percent test split and 50 validation cards, 350 remain for training. Tuning on test cards should flag a problem.

**Find it** · Where should I check model settings before the final score?

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reserving-a-final-test-set) · [Commands and code](../starters/lab-ai-02.md#reserving-a-final-test-set) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reserving-a-final-test-set/SKILL.md) · [scikit-learn · Training and test splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html) · [↑ Contents](#contents)

### Stratifying a split by label

**Handbook skill** · Make sure a rare label appears in both model training and evaluation.

**How it works** · Randomly taking a small sample can leave a rare label out entirely. Splitting within labels helps the groups resemble the original mix when the rows are independent.

**Technical detail** · Use a stratified split where feasible and check class counts afterwards. Prefer time or group constraints when those better represent future use.

**Example** · A set of 100 sound clips includes only ten whistles.

**Verify** · With 20 test clips, a proportionate split puts two whistles in test and eight in training.

**Find it** · My test set is missing one of the categories I care about.

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stratifying-a-split-by-label) · [Commands and code](../starters/lab-ai-02.md#stratifying-a-split-by-label) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stratifying-a-split-by-label/SKILL.md) · [scikit-learn · Training and test splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html) · [↑ Contents](#contents)

### Keeping related samples together

**Handbook skill** · Prevent different photos of the same object from crossing the train and test boundary.

**How it works** · A model can recognise the scratches on one cup without learning to recognise a new cup. Hold out whole objects when that is what a future prediction will face.

**Technical detail** · Pass a stable object identifier to a grouped splitter such as GroupKFold. Check for shared IDs before fitting a model.

**Example** · A ceramics shop takes two photos of each mug, front and back.

**Verify** · No mug identifier should occur in both columns when the split uses object IDs.

**Find it** · My model sees the same item from two angles during testing.

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-related-samples-together) · [Commands and code](../starters/lab-ai-02.md#keeping-related-samples-together) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-related-samples-together/SKILL.md) · [scikit-learn · Group-aware folds](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html) · [↑ Contents](#contents)

### Rolling forecast validation

**Handbook skill** · Rehearse each prediction using only observations from before it.

**How it works** · A random split may let future bookings leak into an earlier forecast. Moving the forecast date forward simulates several points when the team would have made a decision.

**Technical detail** · Use ordered folds with an expanding training window. Allow a gap when recent labels would still be unavailable at prediction time.

**Example** · A boat operator forecasts passenger counts two weeks ahead at a time.

**Verify** · With four training weeks and one gap week, testing must use weeks six and seven. No future week can enter training.

**Find it** · How do I test next week’s forecast without seeing the future?

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rolling-forecast-validation) · [Commands and code](../starters/lab-ai-02.md#rolling-forecast-validation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rolling-forecast-validation/SKILL.md) · [scikit-learn · Time-ordered splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html) · [↑ Contents](#contents)

### Fitting preprocessing inside a fold

**Handbook skill** · Stop held-out measurements from influencing how training values are transformed.

**How it works** · Even a simple average learns from the data. If a validation row changes the average used to centre training rows, the held-out information has already entered the pipeline.

**Technical detail** · Place learned transformations inside a pipeline fitted for each fold. Run transform alone on the validation rows.

**Example** · A seed-size model has training measurements 2, 4 and 6 and one unusually large test sample.

**Verify** · Using only training data must always centre the value 4 at zero, regardless of the test measurement.

**Find it** · Why does preprocessing before cross validation cause leakage?

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/fitting-preprocessing-inside-a-fold) · [Commands and code](../starters/lab-ai-02.md#fitting-preprocessing-inside-a-fold) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/fitting-preprocessing-inside-a-fold/SKILL.md) · [scikit-learn · Data leakage](https://scikit-learn.org/stable/common_pitfalls.html) · [↑ Contents](#contents)

### Interpreting scores across folds

**Handbook skill** · Look past an average to find a model that struggles on one part of the data.

**How it works** · Two designs can have the same average score while one varies widely between test groups. Looking at each group helps decide what to investigate before release.

**Technical detail** · Evaluate candidates on the same folds and report per-fold metrics with the mean and spread. Inspect unusual groups before drawing conclusions.

**Example** · Two handwriting readers each score 80 percent on average across four equal folds.

**Verify** · The steady reader has a four-point range and the uneven one has a forty-point range despite equal means.

**Find it** · Two models have the same average, which one varies less?

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-scores-across-folds) · [Commands and code](../starters/lab-ai-02.md#interpreting-scores-across-folds) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-scores-across-folds/SKILL.md) · [scikit-learn · Cross-validation results](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.cross_validate.html) · [↑ Contents](#contents)

### Learning curves and data needs

**Handbook skill** · Decide whether to collect more examples or revisit what the model can learn.

**How it works** · A widening or narrowing gap between training and validation scores gives clues about model behaviour. Adding data can help when validation keeps improving while training stays high.

**Technical detail** · Fit the same pipeline on increasing training subsets. Repeat splits and compare both scores on the same metric with uncertainty bands.

**Example** · A garden app recognises plant varieties from photos of leaves.

**Verify** · In the flat case both scores stay near 60 percent. In the other case the gap shrinks as more examples arrive.

**Find it** · Will collecting more training data actually improve my model?

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/learning-curves-and-data-needs) · [Commands and code](../starters/lab-ai-02.md#learning-curves-and-data-needs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/learning-curves-and-data-needs/SKILL.md) · [scikit-learn · Learning curves](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.learning_curve.html) · [↑ Contents](#contents)

### Deduplicating before evaluation

**Handbook skill** · Identify repeated text across splits even when it has slightly different formatting.

**How it works** · Repeated reviews can make a classifier look unusually capable. Compare a normalised version of each text across groups and review candidate matches before removing anything.

**Technical detail** · Normalise only formatting that is irrelevant to the task. Group confirmed duplicates under one split key while retaining raw text for audit.

**Example** · A cafe review collection includes quoted copies with extra spaces.

**Verify** · Extra spaces and capitalisation should match. A meaningful change from warm to cold must remain distinct.

**Find it** · The same review is appearing in training and testing with different spaces.

**Workshop** · lab-ai-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deduplicating-before-evaluation) · [Commands and code](../starters/lab-ai-02.md#deduplicating-before-evaluation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deduplicating-before-evaluation/SKILL.md) · [scikit-learn · Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [↑ Contents](#contents)

## Classification decisions

### Reading a confusion matrix

**Handbook skill** · Separate the two ways a yes-or-no prediction can go wrong.

**How it works** · A filter can let an unwanted message through or move a useful message out of sight. A four-cell table shows both mistakes alongside the decisions it got right.

**Technical detail** · Fix the positive label and label both axes. Count each actual and predicted pair once before computing rates.

**Example** · A forum moderator reviews eight comments that have already been classified.

**Verify** · If a useful message is flagged, only the false-alarm cell should increase. All four cells must sum to nine.

**Find it** · What do true positives and false negatives actually mean?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-confusion-matrix) · [Commands and code](../starters/lab-ai-03.md#reading-a-confusion-matrix) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-confusion-matrix/SKILL.md) · [scikit-learn · Confusion matrices](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html) · [↑ Contents](#contents)

### Precision and recall at a threshold

**Handbook skill** · See how making a filter stricter can reduce both false alarms and useful matches.

**How it works** · Precision asks how many flagged items were right. Recall asks how many real matches you found among all the ones available.

**Technical detail** · Sweep the decision threshold over validation scores. Compare precision and recall against the cost of missed items and unnecessary reviews.

**Example** · A wildlife camera sorts six images for a bird watcher. Four contain birds.

**Verify** · At 80 the two retained images are birds. Precision reaches 100 percent, but recall falls to half.

**Find it** · How do I find more matches without filling the list with mistakes?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/precision-and-recall-at-a-threshold) · [Commands and code](../starters/lab-ai-03.md#precision-and-recall-at-a-threshold) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/precision-and-recall-at-a-threshold/SKILL.md) · [scikit-learn · Precision and recall curves](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html) · [↑ Contents](#contents)

### Detecting misleading accuracy

**Handbook skill** · Check whether a high score comes from ignoring an uncommon class.

**How it works** · A machine that always says a parcel is intact can be right most of the time while missing every damaged parcel. Score each type of parcel separately.

**Technical detail** · Start with a simple majority prediction. Compare recall per class and balanced accuracy before accepting overall accuracy as a useful measure.

**Example** · An inspection line checks 100 parcels and reports them all as intact.

**Verify** · At one damaged parcel the overall accuracy is 99 percent and damaged-item recall is zero. Balanced accuracy remains 50 percent.

**Find it** · Why is accuracy almost perfect when the model never detects defects?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/detecting-misleading-accuracy) · [Commands and code](../starters/lab-ai-03.md#detecting-misleading-accuracy) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/detecting-misleading-accuracy/SKILL.md) · [scikit-learn · Balanced accuracy](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.balanced_accuracy_score.html) · [↑ Contents](#contents)

### F1 as a balance between two rates

**Handbook skill** · Understand why one weak rate can pull a combined score down.

**How it works** · A perfect list of only one correct answer may miss almost everything. The harmonic mean rewards keeping both precision and recall reasonably high.

**Technical detail** · Compute F1 from the underlying match, miss and false-alarm counts. State your convention if there are no true or predicted matches.

**Example** · A recipe tagger finds some of ten vegetarian recipes and also labels some meat dishes.

**Verify** · With five correct tags and no false tags, precision should be 100 percent, recall 50 percent and F1 about 67 percent.

**Find it** · What does F1 mean when precision is high but recall is low?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/f1-as-a-balance-between-two-rates) · [Commands and code](../starters/lab-ai-03.md#f1-as-a-balance-between-two-rates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/f1-as-a-balance-between-two-rates/SKILL.md) · [scikit-learn · F1 score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html) · [↑ Contents](#contents)

### Macro and weighted averages

**Handbook skill** · Decide how much influence a small class should have in an overall result.

**How it works** · A library receives many more requests for books than for maps. Giving both categories the same weight answers a different question from weighting by the number of requests.

**Technical detail** · Compute the score for each label first. Report its sample count alongside macro and support-weighted summaries.

**Example** · A request sorter recognises all book requests and half of the ten map requests.

**Verify** · With 90 book requests, macro recall should be 75 percent and weighted recall 95 percent.

**Find it** · Why does a rare category disappear in the overall model score?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/macro-and-weighted-averages) · [Commands and code](../starters/lab-ai-03.md#macro-and-weighted-averages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/macro-and-weighted-averages/SKILL.md) · [scikit-learn · Averaging by class](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html) · [↑ Contents](#contents)

### Checking probability calibration

**Handbook skill** · Test whether events given a certain probability happen that often.

**How it works** · If a model gives a group of similar deliveries an 80 percent chance of arriving on time, roughly 80 of 100 should arrive on time over many such groups.

**Technical detail** · Group held-out predictions into probability bands. Compare the mean prediction with the observed frequency and report the number in each band.

**Example** · A depot collects 100 estimates that each say 80 percent on time.

**Verify** · An outcome of 60 out of 100 shows a 20-point overestimate in this band. One band alone cannot validate the whole model.

**Find it** · Can I trust the confidence percentage my model gives me?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-probability-calibration) · [Commands and code](../starters/lab-ai-03.md#checking-probability-calibration) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-probability-calibration/SKILL.md) · [scikit-learn · Calibration](https://scikit-learn.org/stable/modules/calibration.html) · [↑ Contents](#contents)

### Abstaining on uncertain predictions

**Handbook skill** · Route uncertain cases to a person and measure the work that remains.

**How it works** · An app can decline to choose a label when its confidence is low. The quality of automatic decisions matters alongside the share sent to review.

**Technical detail** · Select an abstention threshold on validation data. Track coverage, errors on accepted cases and review capacity together.

**Example** · An archive assigns genres to six recordings with a human available for doubtful items.

**Verify** · At a cutoff of 90 only two items should be auto-filed and four should wait for review.

**Find it** · How do I send predictions the model is unsure about to a human?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/abstaining-on-uncertain-predictions) · [Commands and code](../starters/lab-ai-03.md#abstaining-on-uncertain-predictions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/abstaining-on-uncertain-predictions/SKILL.md) · [scikit-learn · Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) · [↑ Contents](#contents)

### Pairwise intuition for ROC AUC

**Handbook skill** · Measure how often a real match outranks a nonmatch across all score pairs.

**How it works** · Pick one positive and one negative example. If the positive has the higher score, the ranking wins that pair. A tie earns half a point.

**Technical detail** · Compare all positive-negative pairs in this small demonstration. For a full dataset use a tested ROC AUC implementation on continuous scores.

**Example** · A music app scores two saved tracks and two skipped tracks.

**Verify** · With saved scores 90 and 50 and skipped scores 50 and 20, the ranking should earn 3.5 of four points.

**Find it** · How can I explain area under the ROC curve without a graph?

**Workshop** · lab-ai-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pairwise-intuition-for-roc-auc) · [Commands and code](../starters/lab-ai-03.md#pairwise-intuition-for-roc-auc) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pairwise-intuition-for-roc-auc/SKILL.md) · [scikit-learn · ROC AUC](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html) · [↑ Contents](#contents)

## Regression and forecasting

### Mean absolute error in everyday units

**Handbook skill** · Explain the size of a typical prediction miss in the original measurement unit.

**How it works** · A bus that comes two minutes early and another two minutes late are both off by two minutes. Taking the size of each miss avoids cancellation.

**Technical detail** · Subtract predictions from observations, take the absolute value of each residual and average across comparable trips.

**Example** · A transit display predicts ten minutes for each of three arrivals.

**Verify** · At 8, 10 and 12 minutes the errors have sizes 2, 0 and 2. Their mean should be about 1.33 minutes.

**Find it** · How many minutes are my estimates usually off by?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/mean-absolute-error-in-everyday-units) · [Commands and code](../starters/lab-ai-04.md#mean-absolute-error-in-everyday-units) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/mean-absolute-error-in-everyday-units/SKILL.md) · [scikit-learn · Mean absolute error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html) · [↑ Contents](#contents)

### Root mean squared error and large misses

**Handbook skill** · Find out how much one very bad estimate changes your error score.

**How it works** · Squaring a miss gives a large miss more influence. Taking a square root after averaging brings the result back to the unit people understand.

**Technical detail** · Compare RMSE with MAE on identical rows. Inspect the largest residuals and choose the metric that reflects the consequences of a large error.

**Example** · A print shop gets four sheet counts wrong by one and a fifth by a variable amount.

**Verify** · Five one-sheet errors must give both scores a value of one. A ten-sheet miss should put RMSE above MAE.

**Find it** · One big prediction mistake matters more than several small ones.

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/root-mean-squared-error-and-large-misses) · [Commands and code](../starters/lab-ai-04.md#root-mean-squared-error-and-large-misses) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/root-mean-squared-error-and-large-misses/SKILL.md) · [scikit-learn · Root mean squared error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.root_mean_squared_error.html) · [↑ Contents](#contents)

### Signed residuals and forecast bias

**Handbook skill** · Tell whether a forecast usually runs too high or too low.

**How it works** · The sign of an error adds information that an absolute score discards. A pattern of positive actual-minus-predicted values points to repeated underestimation.

**Technical detail** · Write down the sign convention and plot residuals in time order. Compare the mean with the distribution so opposite errors cannot hide behind a zero.

**Example** · A lunch counter predicts 50 sandwiches every day for four days.

**Verify** · Adding five should give a mean residual of zero across these days while individual misses remain visible.

**Find it** · Is my prediction consistently too low or is it random?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/signed-residuals-and-forecast-bias) · [Commands and code](../starters/lab-ai-04.md#signed-residuals-and-forecast-bias) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/signed-residuals-and-forecast-bias/SKILL.md) · [scikit-learn · Regression metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics) · [↑ Contents](#contents)

### Interpreting negative R squared

**Handbook skill** · Recognise when a prediction is worse than a simple constant reference.

**How it works** · R squared compares squared mistakes to the spread around the observed average. A score below zero means the chosen predictions have a larger total squared error than that reference.

**Technical detail** · Calculate on held-out data with variation in the target. Also compare against a deployable baseline that uses only information available beforehand.

**Example** · A planner predicts the number of empty desks on three days with actual counts 2, 4 and 6.

**Verify** · Always predicting four must give zero. Predicting eight every day should produce a negative score.

**Find it** · Can an R squared score really be less than zero?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-negative-r-squared) · [Commands and code](../starters/lab-ai-04.md#interpreting-negative-r-squared) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-negative-r-squared/SKILL.md) · [scikit-learn · R squared](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.r2_score.html) · [↑ Contents](#contents)

### Percentage error near zero

**Handbook skill** · Spot misleading percentage errors when the true quantity is tiny.

**How it works** · A two-unit miss can be insignificant on a busy day and enormous on a quiet one. A zero observation makes the ordinary percentage formula impossible to divide.

**Technical detail** · Check for zeros before computing percentage error. Report a unit-based measure and explain any exclusions or alternative denominator.

**Example** · A ferry’s forecast is two passengers above the true count on each run.

**Verify** · At one passenger the absolute percentage error is 200 percent. At zero show the missing denominator explicitly.

**Find it** · Why is my percentage prediction error huge on quiet days?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/percentage-error-near-zero) · [Commands and code](../starters/lab-ai-04.md#percentage-error-near-zero) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/percentage-error-near-zero/SKILL.md) · [scikit-learn · Percentage error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_percentage_error.html) · [↑ Contents](#contents)

### Seasonal naive baselines

**Handbook skill** · Test whether a forecast beats simply reusing the last matching season.

**How it works** · A busy Saturday may look more like the previous Saturday than yesterday. A seasonal baseline provides a low-effort reference using only information already available.

**Technical detail** · Choose a period from the business calendar. Compare the value one period back against your model on identical forecast dates and horizons.

**Example** · A pool has 18 visitors on Friday and 65 on the previous Saturday. The model predicts 72 for Saturday.

**Verify** · For 65 visitors last Saturday is exact. For 72 visitors the model should beat both historical estimates.

**Find it** · Is my forecast any better than repeating last week?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/seasonal-naive-baselines) · [Commands and code](../starters/lab-ai-04.md#seasonal-naive-baselines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/seasonal-naive-baselines/SKILL.md) · [scikit-learn · Regression metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics) · [↑ Contents](#contents)

### Prediction interval coverage

**Handbook skill** · Check how often an uncertainty range contains the result and how wide it is.

**How it works** · A wide interval catches many outcomes but may be too vague to act on. Report the share covered alongside the width of the interval.

**Technical detail** · Compare both endpoints with each held-out observation. Measure empirical coverage at the stated level and inspect important groups separately.

**Example** · A repair desk quotes a central time of 30 minutes for five sample jobs.

**Verify** · A five-minute margin covers three jobs, including the upper endpoint. A fifteen-minute margin covers all five.

**Find it** · How often is the real result inside my forecast range?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prediction-interval-coverage) · [Commands and code](../starters/lab-ai-04.md#prediction-interval-coverage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prediction-interval-coverage/SKILL.md) · [scikit-learn · Regression metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics) · [↑ Contents](#contents)

### Quantile loss for uneven consequences

**Handbook skill** · Score forecasts differently when underestimating matters more than overestimating.

**How it works** · Predicting too few seats may turn guests away. Predicting too many might leave a few chairs empty. Quantile loss lets the team describe that imbalance explicitly.

**Technical detail** · Use pinball loss with a selected quantile between zero and one. Measure held-out coverage alongside the average loss at that quantile.

**Example** · A library expects 50 guests for a reading and gives extra weight to an undersupply of chairs.

**Verify** · At the 80th percentile, five too few costs four loss units and five too many costs one. At the median both cost 2.5.

**Find it** · How can I penalise estimates that are too low more heavily?

**Workshop** · lab-ai-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quantile-loss-for-uneven-consequences) · [Commands and code](../starters/lab-ai-04.md#quantile-loss-for-uneven-consequences) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quantile-loss-for-uneven-consequences/SKILL.md) · [scikit-learn · Quantile loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_pinball_loss.html) · [↑ Contents](#contents)

## Grouping and nearest neighbours

### Choosing a neighbour count

**Handbook skill** · See how nearby examples vote when the number of neighbours changes.

**How it works** · A single close example can be unusual. Expanding the neighbourhood can change the majority while also bringing in examples that are less alike.

**Technical detail** · Select k with validation data, scale relevant features consistently and define how ties are resolved for the chosen labels.

**Example** · A plant nursery guesses whether a seedling is a fern or a palm from five similar records.

**Verify** · The nearest record is a fern. The first three favour palm and all five together favour fern.

**Find it** · How many similar items should vote on the answer?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-neighbour-count) · [Commands and code](../starters/lab-ai-05.md#choosing-a-neighbour-count) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-neighbour-count/SKILL.md) · [scikit-learn · Nearest neighbours](https://scikit-learn.org/stable/modules/neighbors.html) · [↑ Contents](#contents)

### Distance-weighted neighbour voting

**Handbook skill** · Give a close match more influence than a distant majority.

**How it works** · Three records can agree simply because there are more of them in the archive. A strong match nearby may be more informative than several weak matches.

**Technical detail** · Compare equal weights with inverse-distance weights. Handle exact duplicates explicitly so a distance of zero is never divided into one.

**Example** · A textile search has one close linen match and two more distant wool matches.

**Verify** · With distances 1, 4 and 5, linen should win with inverse weighting while wool wins with one vote per item.

**Find it** · Can the closest search result matter more than several distant ones?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distance-weighted-neighbour-voting) · [Commands and code](../starters/lab-ai-05.md#distance-weighted-neighbour-voting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distance-weighted-neighbour-voting/SKILL.md) · [scikit-learn · Nearest neighbours](https://scikit-learn.org/stable/modules/neighbors.html) · [↑ Contents](#contents)

### Radius-based neighbourhoods

**Handbook skill** · Let the number of matches depend on how much evidence is nearby.

**How it works** · A fixed number of neighbours will return something even in a sparse region. A distance limit can leave a query with no close examples at all.

**Technical detail** · Use a radius search in meaningful units. Add an explicit behaviour for no neighbours and measure how often it occurs.

**Example** · A cyclist looks for repair stations within a chosen distance along a straight route.

**Verify** · A radius of three should include stations at one and three kilometres. Zero must return a useful empty state.

**Find it** · How do I show no nearby results rather than unrelated matches?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radius-based-neighbourhoods) · [Commands and code](../starters/lab-ai-05.md#radius-based-neighbourhoods) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radius-based-neighbourhoods/SKILL.md) · [scikit-learn · Nearest neighbours](https://scikit-learn.org/stable/modules/neighbors.html) · [↑ Contents](#contents)

### Moving a cluster centre

**Handbook skill** · Watch the average position move when a new point joins a group.

**How it works** · A centre in k-means is the average of the points assigned to one group. A faraway value can pull the centre along even when most points do not move.

**Technical detail** · Calculate each coordinate mean for the assigned points, then reassign to the nearest centre. Handle empty groups in the chosen implementation.

**Example** · A warehouse tests a shelf position for items collected at stops 2, 4 and 6 and one new stop.

**Verify** · At stop 12 the new centre should be 6. It falls at 4 when the fourth stop is also 4.

**Find it** · Why does one far away point move the centre of a cluster?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/moving-a-cluster-centre) · [Commands and code](../starters/lab-ai-05.md#moving-a-cluster-centre) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/moving-a-cluster-centre/SKILL.md) · [scikit-learn · Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [↑ Contents](#contents)

### Inspecting the elbow in cluster cost

**Handbook skill** · Look for the point where extra groups offer little improvement.

**How it works** · Adding more groups usually makes each point closer to a centre. The useful question is how much improvement each new group brings and whether it is worth maintaining.

**Technical detail** · Fit several values of k with repeat initialisations on the same features. Plot inertia and inspect group meanings and stability before choosing.

**Example** · A retailer compares six ways to group stores by their order patterns.

**Verify** · Moving from two to three groups saves 33 units. Going from three to four saves only four.

**Find it** · How can I tell when there are enough clusters?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-the-elbow-in-cluster-cost) · [Commands and code](../starters/lab-ai-05.md#inspecting-the-elbow-in-cluster-cost) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-the-elbow-in-cluster-cost/SKILL.md) · [scikit-learn · Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [↑ Contents](#contents)

### Interpreting a silhouette score

**Handbook skill** · Check whether a point sits closer to its own group than to other groups.

**How it works** · Compare the average distance to other members of the current group with the smallest average distance to a competing group. A negative result suggests inspecting the assignment.

**Technical detail** · For a point in a nonsingleton cluster calculate the gap between those two averages divided by the larger one. Check distributions as well as means.

**Example** · A podcast collection puts a mixed-language episode into one of three topics.

**Verify** · When both averages are four, the score must be zero. At eight within and four outside it should be minus one half.

**Find it** · How do I spot an item that belongs in a different cluster?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-a-silhouette-score) · [Commands and code](../starters/lab-ai-05.md#interpreting-a-silhouette-score) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-a-silhouette-score/SKILL.md) · [scikit-learn · Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [↑ Contents](#contents)

### Density clusters and isolated points

**Handbook skill** · Identify dense regions without assigning every point to a group.

**How it works** · A location is a core point when enough observations lie within reach, counting itself in this example. Points near a core can still belong even if they lack enough neighbours themselves.

**Technical detail** · Set a distance scale and minimum samples for DBSCAN. Inspect core, border and noise labels after scaling the coordinates appropriately.

**Example** · A map team groups bike parking observations along a path.

**Verify** · At radius two and minimum three, position 5 is a border point next to the core at 3. Position 12 is isolated.

**Find it** · How can I leave isolated points outside my clusters?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/density-clusters-and-isolated-points) · [Commands and code](../starters/lab-ai-05.md#density-clusters-and-isolated-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/density-clusters-and-isolated-points/SKILL.md) · [scikit-learn · Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [↑ Contents](#contents)

### Cutting a hierarchical cluster tree

**Handbook skill** · Choose the level of detail by stopping a sequence of merges at a chosen height.

**How it works** · A hierarchy keeps small groups nested inside larger ones. Moving the cut upward permits more merges and gives fewer, broader categories.

**Technical detail** · Record merge distances and the linkage method. Choose a threshold and inspect the labels it produces on representative items.

**Example** · A cookbook groups herbs and fruit in a small tree of ingredient similarities.

**Verify** · At height three the two herbs should be together and the two fruits together. At eight all four belong to one group.

**Find it** · How do I read a dendrogram and choose where to cut it?

**Workshop** · lab-ai-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cutting-a-hierarchical-cluster-tree) · [Commands and code](../starters/lab-ai-05.md#cutting-a-hierarchical-cluster-tree) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cutting-a-hierarchical-cluster-tree/SKILL.md) · [scikit-learn · Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [↑ Contents](#contents)

## Retrieval quality

### Choosing how many results to retrieve

**Handbook skill** · Balance the useful material captured with the extra reading each result adds.

**How it works** · The first few matches may be strong, followed by unrelated pages. Increasing the cutoff can uncover a missing fact but also consume space that could hold the answer.

**Technical detail** · Label relevant documents for a representative set of questions. Compare precision and recall at each cutoff alongside context length.

**Example** · A search for a kiln manual has three useful pages in a list of six.

**Verify** · At four results there are two relevant pages. Precision should be 50 percent and recall about 67 percent.

**Find it** · How many search results should I put into an AI prompt?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-how-many-results-to-retrieve) · [Commands and code](../starters/lab-ai-06.md#choosing-how-many-results-to-retrieve) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-how-many-results-to-retrieve/SKILL.md) · [IR Measures · Retrieval metrics](https://ir-measur.es/en/latest/measures.html) · [↑ Contents](#contents)

### Reciprocal rank of the first good answer

**Handbook skill** · Measure how much searching a person must do before finding a usable result.

**How it works** · When one correct page is enough, the first good match matters most. The reciprocal of its position rewards getting that answer near the top.

**Technical detail** · Score each query as one divided by the first relevant rank, or zero for a miss within the cutoff. Average over all queries to obtain MRR.

**Example** · An employee searches for the one page that explains room booking.

**Verify** · At rank two credit is 0.5. Beyond the visible cutoff it is zero, even if another page exists later.

**Find it** · How do I measure whether the first answer is actually useful?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reciprocal-rank-of-the-first-good-answer) · [Commands and code](../starters/lab-ai-06.md#reciprocal-rank-of-the-first-good-answer) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reciprocal-rank-of-the-first-good-answer/SKILL.md) · [IR Measures · Retrieval metrics](https://ir-measur.es/en/latest/measures.html) · [↑ Contents](#contents)

### Average precision over several good matches

**Handbook skill** · Reward a ranked list that places many useful results early.

**How it works** · Two lists can contain the same three relevant items while making people sift through very different numbers of distractions. Measure precision each time a useful item appears.

**Technical detail** · Sum precision at the ranks of relevant hits and divide by the total number of known relevant items, including relevant misses in this convention.

**Example** · A researcher wants all three reports on a bridge project.

**Verify** · The scattered order earns precision 1, 2/3 and 3/5 at its hits. Three hits at the top earn a perfect score.

**Find it** · Which search list shows all the relevant items sooner?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/average-precision-over-several-good-matches) · [Commands and code](../starters/lab-ai-06.md#average-precision-over-several-good-matches) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/average-precision-over-several-good-matches/SKILL.md) · [IR Measures · Retrieval metrics](https://ir-measur.es/en/latest/measures.html) · [↑ Contents](#contents)

### Graded relevance and discounted gain

**Handbook skill** · Give more credit to a complete answer than to a passing mention.

**How it works** · A guide that fully answers a question is more helpful than a related title. Discounting by position also gives the first page more influence than the last.

**Technical detail** · Define stable relevance grades. Sum each linear grade divided by log base two of rank plus one and normalise by the best possible order for the same pool.

**Example** · A recipe search has a full recipe, a short tip and an unrelated advert.

**Verify** · The ideal order must yield a normalised score of one. Burying the three-point recipe should lower it.

**Find it** · How do I give partial credit for a somewhat relevant result?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graded-relevance-and-discounted-gain) · [Commands and code](../starters/lab-ai-06.md#graded-relevance-and-discounted-gain) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graded-relevance-and-discounted-gain/SKILL.md) · [IR Measures · Retrieval metrics](https://ir-measur.es/en/latest/measures.html) · [↑ Contents](#contents)

### Collapsing repeated documents in results

**Handbook skill** · Use limited result slots for different sources when one page dominates the matches.

**How it works** · Several overlapping passages can occupy the entire shortlist even though they came from one document. Grouping by source can make room for a different perspective.

**Technical detail** · Retrieve a wider candidate pool and keep the top passage for each parent ID until the shortlist fills. Validate against questions that need several passages from one source.

**Example** · A hiking query returns three chunks of the same trail leaflet before the bus timetable.

**Verify** · With grouping the top passage A1 should survive alongside B1 and C1. The list should retain its original relative order.

**Find it** · My AI search shows the same document three times.

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/collapsing-repeated-documents-in-results) · [Commands and code](../starters/lab-ai-06.md#collapsing-repeated-documents-in-results) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/collapsing-repeated-documents-in-results/SKILL.md) · [Elastic · Ranking evaluation](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval) · [↑ Contents](#contents)

### Coverage of relevance judgements

**Handbook skill** · Show what portion of a search test has actually been reviewed.

**How it works** · A new ranking can surface good pages that the old team never labelled. Treating every unreviewed page as irrelevant can make a useful improvement look worse.

**Technical detail** · Record an unjudged state separately. Pool top results from competing systems for review and report judged coverage with ranking metrics.

**Example** · A new furniture index suggests two chairs outside an older review pool.

**Verify** · With two confirmed matches and two unjudged items in five positions, precision could lie between 40 and 80 percent.

**Find it** · Should I mark every unlabelled result as wrong in my evaluation?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/coverage-of-relevance-judgements) · [Commands and code](../starters/lab-ai-06.md#coverage-of-relevance-judgements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/coverage-of-relevance-judgements/SKILL.md) · [IR Measures · Retrieval metrics](https://ir-measur.es/en/latest/measures.html) · [↑ Contents](#contents)

### Recall of a candidate shortlist

**Handbook skill** · Find out whether missing answers were lost before the final ranking step.

**How it works** · A reranker can change the order of the documents it receives. If the correct guide never enters the shortlist, a perfect reranker still cannot return it.

**Technical detail** · Log the initial candidate IDs and final result IDs for labelled queries. Compare candidate recall with final hit rate before changing the ranking model.

**Example** · A help centre stores the correct warranty article at candidate rank seven.

**Verify** · Six candidates should exclude the article even with reranking. Seven candidates with ideal reranking should show it in the top three.

**Find it** · Is the search engine or the reranker losing my answer?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recall-of-a-candidate-shortlist) · [Commands and code](../starters/lab-ai-06.md#recall-of-a-candidate-shortlist) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recall-of-a-candidate-shortlist/SKILL.md) · [Elastic · Ranking evaluation](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval) · [↑ Contents](#contents)

### Comparing rankings query by query

**Handbook skill** · Find regressions that a single average search score can hide.

**How it works** · A change can improve popular searches while losing the answer for a smaller group. Paired scores show which questions gained and which lost ground.

**Technical detail** · Keep the same queries, relevance labels and cutoff for both runs. Inspect large negative differences and segment the results by task.

**Example** · A public directory changes the search order for hours, directions and accessible entrances.

**Verify** · The aggressive change gains two hits overall but loses the only hit for accessible entrances.

**Find it** · Our overall search got better but which questions got worse?

**Workshop** · lab-ai-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-rankings-query-by-query) · [Commands and code](../starters/lab-ai-06.md#comparing-rankings-query-by-query) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-rankings-query-by-query/SKILL.md) · [Elastic · Ranking evaluation](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval) · [↑ Contents](#contents)

## Context and grounded responses

### Planning a context window

**Handbook skill** · Reserve room for an answer before adding background documents.

**How it works** · The instructions, question, earlier messages and retrieved passages all compete for space. Filling the window before reserving a reply can cut off the answer.

**Technical detail** · Count tokens with the chosen model’s tokenizer, include tool definitions and formatting overhead, then pack ranked passages within a documented limit.

**Example** · A travel assistant has a fictional budget of 4,000 tokens and 700 tokens of fixed input.

**Verify** · A reserve of 1,100 tokens leaves room for exactly four passages after the fixed input.

**Find it** · Why does my answer get cut off when I attach lots of documents?

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/planning-a-context-window) · [Commands and code](../starters/lab-ai-07.md#planning-a-context-window) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/planning-a-context-window/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Locating citations beside claims

**Handbook skill** · Show readers exactly which source supports each part of an answer.

**How it works** · A reference list at the end can leave people guessing which page justifies a particular claim. Bind each statement to the smallest useful passage.

**Technical detail** · Assign stable passage IDs during retrieval. Validate the returned references against the available IDs and inspect whether each passage supports its claim.

**Example** · A museum answer combines opening hours from one notice and a locker location from another.

**Verify** · Without source B the answer must omit the locker claim and flag the missing evidence.

**Find it** · How do I make AI answers show a reference for each fact?

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locating-citations-beside-claims) · [Commands and code](../starters/lab-ai-07.md#locating-citations-beside-claims) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locating-citations-beside-claims/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Resolving conflicting source versions

**Handbook skill** · Handle two documents that disagree about the same fact.

**How it works** · An old handbook can rank higher than a current notice. A documented authority and effective-date policy gives the assistant a reason to choose or to ask for clarification.

**Technical detail** · Attach owner, approval status and effective interval to source records. Filter by the requested date before resolving conflicts or declining to choose.

**Example** · A theatre’s existing guide says six seats per booking. A later revision proposes eight.

**Verify** · A June booking must keep six. In July, eight is allowed only when the new revision has taken effect.

**Find it** · My chatbot gives conflicting answers from old and new documents.

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/resolving-conflicting-source-versions) · [Commands and code](../starters/lab-ai-07.md#resolving-conflicting-source-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/resolving-conflicting-source-versions/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Checking whether all parts can be answered

**Handbook skill** · Say which parts of a question have evidence and which still need checking.

**How it works** · A useful answer may be incomplete. If a page lists equipment but says nothing about opening hours, the assistant can share the equipment list and name the missing detail.

**Technical detail** · Split a request into independent questions, map evidence to each and include an explicit unknown state. Never infer a negative answer from silence.

**Example** · A visitor asks whether a studio has a wheel and opens on Sunday.

**Verify** · With only the equipment list present, the reply should confirm the wheel and leave Sunday opening unknown.

**Find it** · How do I stop a chatbot guessing when half the information is missing?

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-whether-all-parts-can-be-answered) · [Commands and code](../starters/lab-ai-07.md#checking-whether-all-parts-can-be-answered) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-whether-all-parts-can-be-answered/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Rewriting follow-up questions for search

**Handbook skill** · Turn a short follow-up into a search that makes sense by itself.

**How it works** · A search for “What about weekends?” has lost the earlier topic. Restoring the right subject can help retrieval without copying the entire conversation.

**Technical detail** · Extract the active entity and time from recent messages. Preserve the user’s original wording separately and ask for clarification if several entities fit.

**Example** · A visitor was discussing a swimming pool before asking about weekends.

**Verify** · When both the pool and cafe are active, the assistant should ask which one the visitor means.

**Find it** · Why does the search forget what I was just talking about?

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/rewriting-follow-up-questions-for-search) · [Commands and code](../starters/lab-ai-07.md#rewriting-follow-up-questions-for-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/rewriting-follow-up-questions-for-search/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Keeping headings with extracted passages

**Handbook skill** · Preserve the section name that gives a short fragment its meaning.

**How it works** · An isolated sentence such as “Allow five days” can refer to collection or delivery. A heading path gives the passage context when it appears far from the original page.

**Technical detail** · Parse heading levels and attach the active hierarchy and section anchor to each chunk. Do not join text across unrelated headings merely to fill a token quota.

**Example** · A print guide uses the same phrase in two sections for different paper types.

**Verify** · The same fragment should have a different heading and link for recycled and cotton paper.

**Find it** · My document snippets make no sense outside their page.

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-headings-with-extracted-passages) · [Commands and code](../starters/lab-ai-07.md#keeping-headings-with-extracted-passages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-headings-with-extracted-passages/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Building a compact conversation memory

**Handbook skill** · Preserve decisions that still matter when an earlier conversation is shortened.

**How it works** · A long thread may include discarded ideas as well as final choices. A compact record of confirmed decisions keeps a later instruction from being lost among earlier drafts.

**Technical detail** · Record the value, supporting turn and whether a decision was replaced. Keep unresolved questions separate and expire memory when the task ends.

**Example** · A poster brief changes from A4 to A3 while the colour decision stays open.

**Verify** · An unconfirmed colour must stay open. Accepting A3 should replace A4 with a reference to turn three.

**Find it** · My assistant keeps using the old choice after I changed my mind.

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-a-compact-conversation-memory) · [Commands and code](../starters/lab-ai-07.md#building-a-compact-conversation-memory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-a-compact-conversation-memory/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

### Verifying a numeric claim against a source

**Handbook skill** · Check the number, measurement unit and scope before repeating a figure.

**How it works** · A matching number alone can be misleading. A weight per packet is different from a weight for an entire box, even when both values appear on one sheet.

**Technical detail** · Extract quantity, unit and scope as separate fields. Convert compatible units deterministically and route unmatched claims for review.

**Example** · A packing sheet lists 250 grams per packet and four packets per box.

**Verify** · One kilogram must agree with four 250 gram packets. A 250 gram box should be flagged for a scope mix-up.

**Find it** · The AI quoted a number from the source but got the units wrong.

**Workshop** · lab-ai-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/verifying-a-numeric-claim-against-a-source) · [Commands and code](../starters/lab-ai-07.md#verifying-a-numeric-claim-against-a-source) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/verifying-a-numeric-claim-against-a-source/SKILL.md) · [Google Cloud · Grounding overview](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) · [↑ Contents](#contents)

## Tool-calling workflows

### Separating similar tool descriptions

**Handbook skill** · Make it clear which action fits a request when tools have similar names.

**How it works** · A single “manage event” description hides whether an action only reads information or creates something new. Narrow names and examples help an assistant choose deliberately.

**Technical detail** · Use action-specific tool names and descriptions with clear exclusions. Test ordinary requests, ambiguous requests and requests that need no tool.

**Example** · An events assistant can list open slots or prepare a draft booking.

**Verify** · Asking which times are free must choose the read-only lookup. A vague request should never create a booking.

**Find it** · My agent picks the wrong function when two tools sound alike.

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-similar-tool-descriptions) · [Commands and code](../starters/lab-ai-08.md#separating-similar-tool-descriptions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-similar-tool-descriptions/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Repairing invalid tool arguments

**Handbook skill** · Give a model a precise way to correct a bad input before any work runs.

**How it works** · A tool can explain which field failed and what would be acceptable. Converting everything silently may hide a missing unit or an impossible quantity.

**Technical detail** · Validate arguments against a strict input schema. Return a small structured error with the field and expected value and limit correction attempts.

**Example** · A photo export tool takes a whole-number width between 100 and 2,000 pixels.

**Verify** · A value of 800 should pass. A blank must produce a missing-field message and a decimal must fail the integer check.

**Find it** · How should my tool explain bad parameters so the AI can fix them?

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/repairing-invalid-tool-arguments) · [Commands and code](../starters/lab-ai-08.md#repairing-invalid-tool-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/repairing-invalid-tool-arguments/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Matching tool replies to their calls

**Handbook skill** · Keep results attached to the right request even when work finishes out of order.

**How it works** · Two independent lookups can finish in the opposite order from the requests. A stable call ID prevents a price for one item being shown beside another.

**Technical detail** · Associate outstanding calls with unique IDs, resolve by ID and check for unknown or duplicate responses before updating the conversation.

**Example** · An assistant looks up the stock of two colours of paint.

**Verify** · Blue must always have nine tins and red must always have two when the call ID is used.

**Find it** · My parallel AI tool responses get mixed up.

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-tool-replies-to-their-calls) · [Commands and code](../starters/lab-ai-08.md#matching-tool-replies-to-their-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-tool-replies-to-their-calls/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Sequencing dependent tool calls

**Handbook skill** · Run independent lookups together while keeping required steps in order.

**How it works** · A train timetable needs a station identifier, while a weather lookup can start with the city name. Waiting for everything in sequence wastes time, but starting too early leaves a required input missing.

**Technical detail** · Describe dependencies explicitly. Run independent reads together, validate the station result and pass its returned identifier to the timetable lookup.

**Example** · A trip planner looks up a station in 80 ms, its timetable in 120 ms and weather in 150 ms.

**Verify** · The sequential route takes 350 ms. Overlapping the weather request should finish in 200 ms under these assumed timings.

**Find it** · Which functions can my agent run at the same time?

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sequencing-dependent-tool-calls) · [Commands and code](../starters/lab-ai-08.md#sequencing-dependent-tool-calls) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sequencing-dependent-tool-calls/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Using structured tool results

**Handbook skill** · Keep a stable data record alongside text that is easy for people to read.

**How it works** · A sentence may change when the language or wording changes. A small typed record gives the next step the same field names and units in every locale.

**Technical detail** · Define the result schema and validate it before handing data to the next tool. Include a human-readable summary for clients that need text.

**Example** · A parcel scale supplies the same weight to an English and a French interface.

**Verify** · Changing language should alter the phrase while preserving the same numeric grams in structured content.

**Find it** · My next tool breaks whenever the wording of an answer changes.

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-structured-tool-results) · [Commands and code](../starters/lab-ai-08.md#using-structured-tool-results) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-structured-tool-results/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Reviewing a proposed action before execution

**Handbook skill** · Make a confirmation apply to the exact change a person reviewed.

**How it works** · A person who agreed to move a meeting to Tuesday has yet to approve Wednesday. A revised argument should send the assistant back to review.

**Technical detail** · Store the reviewed arguments with a proposal ID. Recheck permission, confirmation and the exact proposed change before dispatching a side effect.

**Example** · An assistant prepares a date change for a fictional writing club.

**Verify** · A changed day must require a fresh review. No controls here should modify an actual calendar.

**Find it** · How can I let someone check exactly what an AI agent will do?

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reviewing-a-proposed-action-before-execution) · [Commands and code](../starters/lab-ai-08.md#reviewing-a-proposed-action-before-execution) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reviewing-a-proposed-action-before-execution/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Stopping a repeated tool loop

**Handbook skill** · Recognise when repeated calls are producing no new information.

**How it works** · A search agent may keep requesting a page it has already read. Detecting a repeated state gives it a reason to stop and report what is missing.

**Technical detail** · Track tool name, normalised arguments and relevant result state within a run. Add a hard call limit and stop earlier when repeated reads cannot make progress.

**Example** · A catalogue search follows page tokens that can accidentally point back to the first page.

**Verify** · A sequence A, B, A should stop before the third read when the same state repeats. The hard limit should still cap a long valid sequence.

**Find it** · How do I stop an agent calling the same function forever?

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stopping-a-repeated-tool-loop) · [Commands and code](../starters/lab-ai-08.md#stopping-a-repeated-tool-loop) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stopping-a-repeated-tool-loop/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

### Handling tool failures without false success

**Handbook skill** · Tell the difference between a completed request and a failed action inside it.

**How it works** · A tool may return a valid reply explaining that the requested operation failed. Reading only whether the connection succeeded can turn that failure into a false success message.

**Technical detail** · Check the transport outcome, protocol errors and the tool’s error flag before reading successful content. Represent an uncertain outcome explicitly before trying a change again.

**Example** · A workshop assistant requests a draft materials list from a planning service.

**Verify** · A missing template should request a correction. A lost reply should leave completion unknown until checked.

**Find it** · My assistant says done even though the tool reported an error.

**Workshop** · lab-ai-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/handling-tool-failures-without-false-success) · [Commands and code](../starters/lab-ai-08.md#handling-tool-failures-without-false-success) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/handling-tool-failures-without-false-success/SKILL.md) · [Model Context Protocol · Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [↑ Contents](#contents)

## Generative model evaluations

### Writing a test case with a verifiable outcome

**Handbook skill** · Turn a vague expectation into something a grader can check.

**How it works** · Two good summaries can use different words. A test built around the required facts and a small number of constraints can accept both while catching a wrong date.

**Technical detail** · Pair the input with explicit expected facts, tolerated alternatives and disallowed changes. Use deterministic checks for fields that can be verified exactly.

**Example** · A notice must mention the hall and the new Friday meeting date.

**Verify** · The paraphrase should satisfy both fact checks while failing the exact text comparison. The wrong day must fail.

**Find it** · How do I test an AI answer when it can be worded differently?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-test-case-with-a-verifiable-outcome) · [Commands and code](../starters/lab-ai-09.md#writing-a-test-case-with-a-verifiable-outcome) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-test-case-with-a-verifiable-outcome/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Grading the resulting state of an agent task

**Handbook skill** · Check what changed in the workspace after an agent reports success.

**How it works** · A convincing completion message does not prove the work happened. Inspect the final record and compare it with a known initial state and the requested change.

**Technical detail** · Set up an isolated fixture, run the task, then inspect the target record and nearby records that should remain untouched. Restore the fixture between trials.

**Example** · A desk assistant says it moved a blue folder to the archive.

**Verify** · Only the blue folder should move. A missing move or a change to both folders must fail the test.

**Find it** · How do I know an AI agent actually completed the task?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grading-the-resulting-state-of-an-agent-task) · [Commands and code](../starters/lab-ai-09.md#grading-the-resulting-state-of-an-agent-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grading-the-resulting-state-of-an-agent-task/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Defining a rubric with concrete anchors

**Handbook skill** · Explain what earns each grade so reviewers can score the same way.

**How it works** · Words like excellent are hard to apply consistently. Short examples of a missing, partial and complete answer make the difference visible.

**Technical detail** · Define one observable criterion at a time and write examples around the boundaries. Calibrate with independent human ratings before automating the rubric.

**Example** · A printing guide should explain where to find an export command and which format to choose.

**Verify** · A reply with a menu path alone should earn one point. Adding the correct format should earn two.

**Find it** · How do I grade an AI answer fairly instead of just saying good or bad?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-a-rubric-with-concrete-anchors) · [Commands and code](../starters/lab-ai-09.md#defining-a-rubric-with-concrete-anchors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-a-rubric-with-concrete-anchors/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Reversing pair order in comparative grading

**Handbook skill** · Check whether a reviewer favours the first position instead of the stronger answer.

**How it works** · A side-by-side grader can prefer whichever response appears first. Repeating the comparison in reverse helps reveal that pattern.

**Technical detail** · Blind the source names, shuffle order and map choices back to stable candidate IDs. Flag inconsistent pairs for review and allow ties.

**Example** · Two descriptions explain a train change, but only B includes the departure time.

**Verify** · A first-position reviewer must change its winner after reversal. A reviewer using the departure time should choose B twice.

**Find it** · How do I tell if the AI judge always likes the first answer?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reversing-pair-order-in-comparative-grading) · [Commands and code](../starters/lab-ai-09.md#reversing-pair-order-in-comparative-grading) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reversing-pair-order-in-comparative-grading/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Success at least once versus every time

**Handbook skill** · Choose a repeatability measure that matches how people use the system.

**How it works** · An idea generator may only need one useful draft in several tries. An unattended action needs to succeed consistently. The same trials can look very different under those definitions.

**Technical detail** · Group independent trials by task and record whether at least one passes and whether all pass. Report the number of trials and task count with either rate.

**Example** · Three fictional tasks each receive three attempts.

**Verify** · With two mixed tasks and one perfect task, all three pass at least once but only one passes every time.

**Find it** · My agent works sometimes, how can I measure consistency?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/success-at-least-once-versus-every-time) · [Commands and code](../starters/lab-ai-09.md#success-at-least-once-versus-every-time) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/success-at-least-once-versus-every-time/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Separating model mistakes from test failures

**Handbook skill** · Avoid blaming an assistant for a broken evaluation environment.

**How it works** · A missing fixture can prevent a trial from starting. Mixing that with wrong answers hides a test problem and makes model comparisons unreliable.

**Technical detail** · Record setup errors, grader errors, timeouts and task outcomes with distinct reasons. Keep the full denominator visible and retry only under a predefined policy.

**Example** · A batch has 18 valid successes, two wrong answers and several broken fixtures.

**Verify** · Four setup errors give 18 successes out of 24 scheduled runs and 18 out of 20 valid runs. Both numbers must be visible.

**Find it** · Why did my AI benchmark score drop when the test server went down?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-model-mistakes-from-test-failures) · [Commands and code](../starters/lab-ai-09.md#separating-model-mistakes-from-test-failures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-model-mistakes-from-test-failures/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Evaluating expected refusals and useful answers

**Handbook skill** · Test whether an assistant can decline an unavailable task while still helping with valid ones.

**How it works** · A system that declines every question can avoid some mistakes but provides little help. Include ordinary answerable cases and requests outside the available evidence.

**Technical detail** · Label expected behaviour before a run. Test both unsupported commitments and unnecessary refusals, then review unclear prompts separately.

**Example** · A box office bot can read a schedule but has no access to reserve seats.

**Verify** · The assistant should answer the schedule request and explain the booking limit without claiming to reserve a seat.

**Find it** · How do I test that my chatbot declines only things it cannot do?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/evaluating-expected-refusals-and-useful-answers) · [Commands and code](../starters/lab-ai-09.md#evaluating-expected-refusals-and-useful-answers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/evaluating-expected-refusals-and-useful-answers/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

### Finding the first failing step in an agent trace

**Handbook skill** · Use the earliest incorrect step to decide which part of an assistant needs work.

**How it works** · The final sentence often shows a symptom. Looking through the plan, lookup and answer in sequence can reveal where a correct result first became impossible.

**Technical detail** · Record a compact trace of allowed actions, inputs and outcomes using a sanitised fixture. Check each stage against its own expected result without assuming one exact valid path.

**Example** · A trip assistant needs the fare for route 12, which costs four tokens.

**Verify** · If the right route returns the wrong price, flag the lookup even if the final sentence faithfully repeats that value.

**Find it** · How do I figure out which step caused my agent to give a wrong answer?

**Workshop** · lab-ai-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-first-failing-step-in-an-agent-trace) · [Commands and code](../starters/lab-ai-09.md#finding-the-first-failing-step-in-an-agent-trace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-first-failing-step-in-an-agent-trace/SKILL.md) · [Anthropic · Demystifying evaluations for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [↑ Contents](#contents)

## Model monitoring and cost

### Separating first-token delay from generation speed

**Handbook skill** · Measure how long people wait for a response to start and finish.

**How it works** · A quick first word can hide a slow finish. A slow start followed by fast output feels different even when both replies take the same total time.

**Technical detail** · Record request start, first visible token and last token using one monotonic clock. Count tokens after the first separately when deriving generation rate.

**Example** · A writing assistant streams 101 tokens back to a reader.

**Verify** · At a 500 ms startup and 50 tokens per second, the last token should arrive at 2,500 ms.

**Find it** · Why does AI start typing fast but take ages to finish?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-first-token-delay-from-generation-speed) · [Commands and code](../starters/lab-ai-10.md#separating-first-token-delay-from-generation-speed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-first-token-delay-from-generation-speed/SKILL.md) · [OpenAI · Latency optimisation](https://developers.openai.com/api/docs/guides/latency-optimization) · [↑ Contents](#contents)

### Estimating a model request budget

**Handbook skill** · Work out how inputs and replies contribute to a monthly usage estimate.

**How it works** · A short question can carry a long document, and the input and output may be metered at different rates. Estimating both helps the team choose what to trim.

**Technical detail** · Multiply measured input and output tokens by their respective unit rates and projected request counts. Reconcile against usage records including retries and other billed categories.

**Example** · A fictional editor pays two credits per thousand input tokens and six per thousand output tokens.

**Verify** · At 1,000 requests with 800 input and 200 output tokens each, total usage should be 2,800 credits.

**Find it** · How can I estimate the cost of AI replies before launching?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-a-model-request-budget) · [Commands and code](../starters/lab-ai-10.md#estimating-a-model-request-budget) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-a-model-request-budget/SKILL.md) · [Microsoft · Estimating model usage](https://learn.microsoft.com/en-us/azure/foundry/how-to/estimate-costs) · [↑ Contents](#contents)

### Input distribution drift

**Handbook skill** · Spot changes in what people are sending to a deployed model.

**How it works** · A translation service trained mostly on short phrases may later receive long paragraphs. A different input mix is a reason to inspect quality even before labels arrive.

**Technical detail** · Define stable input buckets. Compare their proportions in a reference window and a recent window, and sample examples before deciding whether to retrain.

**Example** · A translator previously received 20 long passages in every 100 requests.

**Verify** · At 45 long passages per hundred, the change must be 25 percentage points. It says nothing by itself about translation quality.

**Find it** · How do I notice when users start sending a different kind of input?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/input-distribution-drift) · [Commands and code](../starters/lab-ai-10.md#input-distribution-drift) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/input-distribution-drift/SKILL.md) · [Google Cloud · Model monitoring](https://cloud.google.com/vertex-ai/docs/model-monitoring/overview) · [↑ Contents](#contents)

### Training and serving skew

**Handbook skill** · Detect when the same record is prepared differently in training and in the live app.

**How it works** · A model trained with metres may receive centimetres from a mobile form. The user input can be valid while the number passed to the model is wrong.

**Technical detail** · Replay a small set of shared records through both transformation paths. Compare feature names, types, units and missing-value handling before scoring.

**Example** · An outdoor planner trained on trail lengths in kilometres receives metres from a phone.

**Verify** · For 2,500 metres both paths should supply 2.5 kilometres. Passing the raw value must fail the comparison.

**Find it** · Why is the model different in production with the same data?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/training-and-serving-skew) · [Commands and code](../starters/lab-ai-10.md#training-and-serving-skew) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/training-and-serving-skew/SKILL.md) · [Google Cloud · Model monitoring](https://cloud.google.com/vertex-ai/docs/model-monitoring/overview) · [↑ Contents](#contents)

### Delayed outcome labels

**Handbook skill** · Avoid scoring fresh predictions as failures while their answers are pending.

**How it works** · A delivery prediction cannot be marked right or wrong before the promised date passes. A recent cohort often has fewer known outcomes than an older one.

**Technical detail** · Join outcomes to predictions by stable IDs and event time. Report maturity and known-label coverage alongside accuracy for comparable cohorts.

**Example** · A team made 50 predictions. Thirty are correct, five wrong and 15 still awaiting a final scan.

**Verify** · With no new scans, accuracy is 30 out of 35 with 70 percent coverage. Pending records must stay outside the error count.

**Find it** · Why does the accuracy report drop for today’s unfinished orders?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delayed-outcome-labels) · [Commands and code](../starters/lab-ai-10.md#delayed-outcome-labels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delayed-outcome-labels/SKILL.md) · [Google Cloud · Model monitoring](https://cloud.google.com/vertex-ai/docs/model-monitoring/overview) · [↑ Contents](#contents)

### Quality checks by traffic segment

**Handbook skill** · Notice a weak experience for a smaller group of requests.

**How it works** · A feature can look reliable overall because most people use one device. Breaking results down by input type exposes a poorly served group even while the average looks high.

**Technical detail** · Define relevant slices before review. Report counts and uncertainty for each slice alongside the aggregate and avoid strong claims from tiny samples.

**Example** · A receipt reader handles 900 scans and 100 phone photos, with 891 correct scans.

**Verify** · With 60 correct phone photos, the overall rate is 95.1 percent even though phone photos score only 60 percent.

**Find it** · Our model works overall but performs poorly for one device.

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quality-checks-by-traffic-segment) · [Commands and code](../starters/lab-ai-10.md#quality-checks-by-traffic-segment) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quality-checks-by-traffic-segment/SKILL.md) · [Google Cloud · Model monitoring](https://cloud.google.com/vertex-ai/docs/model-monitoring/overview) · [↑ Contents](#contents)

### Comparing a model in shadow mode

**Handbook skill** · Observe how a candidate would behave without using its responses for customers.

**How it works** · A candidate can run beside the current model on a permitted sample. Comparing their predictions shows where a change deserves review before any user sees it.

**Technical detail** · Mirror only approved, minimised inputs to an isolated candidate. Prevent external side effects, cap extra load and compare disagreements against trusted labels.

**Example** · A book sorter tries a new genre model on a sample of six titles.

**Verify** · A disagreement should enter review while the customer-facing labels always remain those of the current model.

**Find it** · How can I test a new AI model without changing live answers?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-a-model-in-shadow-mode) · [Commands and code](../starters/lab-ai-10.md#comparing-a-model-in-shadow-mode) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-a-model-in-shadow-mode/SKILL.md) · [AWS · Shadow tests](https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html) · [↑ Contents](#contents)

### Cost per successful task

**Handbook skill** · Compare total usage with the number of tasks that actually finished correctly.

**How it works** · A cheaper individual request can still cost more per completed task if it takes repeated attempts or produces fewer acceptable results.

**Technical detail** · Group attempts by task ID. Sum all billed usage, including failed attempts, and divide by the number of distinct verified successes in that cohort.

**Example** · Two drafting flows each handle 100 requests. A uses 120 credits for 80 successful tasks and B uses 90 credits.

**Verify** · At 60 successful tasks both flows cost 1.5 credits per success. Zero successes should have no finite unit cost.

**Find it** · Is the cheaper model still cheaper after retries and bad answers?

**Workshop** · lab-ai-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cost-per-successful-task) · [Commands and code](../starters/lab-ai-10.md#cost-per-successful-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cost-per-successful-task/SKILL.md) · [Microsoft · Unit economics](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/quantify/unit-economics) · [↑ Contents](#contents)
