[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Data Engineering and Machine Learning

**How will the team prepare data, train a model and evaluate it after release?**

Keep one path from raw input to measured outcome. A result is much easier to investigate when the dataset, transformation, model and evaluation are all identifiable.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Analysis, vision and learning](#analysis-vision-and-learning) | [NumPy](#numpy) · [pandas](#pandas) · [OpenCV](#opencv) · [scikit-learn](#scikit-learn) · [PyTorch](#pytorch) · [TensorFlow](#tensorflow) · [Jupyter](#jupyter) |
| [Data pipelines](#data-pipelines) | [Databricks](#databricks) · [PySpark](#pyspark) · [Delta tables](#delta-tables) |
| [Model delivery and monitoring](#model-delivery-and-monitoring) | [MLflow](#mlflow) · [DVC](#dvc) · [KServe](#kserve) · [Model deployment and monitoring](#model-deployment-and-monitoring) · [AWS SageMaker](#aws-sagemaker) |

> **Try this with a coding assistant**
>
> Using a synthetic dataset, propose a baseline, a train and test split that respects time, a metric and one failure slice. Identify each transformation that must be fitted on training data alone.

## Analysis, vision and learning

### NumPy

**Numerical library** · NumPy represents numerical data as arrays. Vectorised operations can replace repeated Python loops, but shape and data type determine how values combine.

**Example** · Store hourly sensor readings in a matrix with one row per day. Compute a daily mean along the hour axis while handling missing values explicitly.

**Verify** · Calculate one day by hand. Test an entirely missing row, a partial day and a changed input shape to catch accidental broadcasting.

[Reference](https://numpy.org/doc/stable/) · [↑ Contents](#contents)

### pandas

**Tabular data library** · pandas helps clean, join and aggregate labelled tables in Python. It is a good fit for data that fits comfortably in memory and needs interactive exploration.

**Example** · Join orders to a customer table, group by region and report weekly revenue. Use merge validation to detect duplicate customer keys.

**Verify** · Reconcile revenue before and after the join. Count unmatched rows and decide how to report missing regions explicitly.

[Reference](https://pandas.pydata.org/docs/) · [↑ Contents](#contents)

### OpenCV

**Computer vision library** · OpenCV provides image and video operations such as colour conversion, geometric transforms, contours and feature detection. A simple geometric method can solve many well-controlled imaging tasks.

**Example** · Find the four edges of a document photographed on a table, then apply a perspective transform to make a rectangular preview.

**Verify** · Test a dark surface, a page with a missing corner and strong glare. Preserve the original and offer manual adjustment when the detection is uncertain.

[Reference](https://docs.opencv.org/4.x/) · [↑ Contents](#contents)

### scikit-learn

**Machine learning library** · Scikit-learn provides estimators, preprocessing pipelines and model selection tools. Fit preprocessing only on training data to prevent information leaking into evaluation.

**Example** · Train a baseline classifier that sorts maintenance requests by trade. Group messages from the same incident together when splitting examples.

**Verify** · Compare against predicting the majority class. Inspect errors on a held-out set and confirm the feature extractor learned only from training records.

[Reference](https://scikit-learn.org/stable/common_pitfalls.html) · [↑ Contents](#contents)

### PyTorch

**Deep learning framework** · PyTorch supports tensor computation, automatic differentiation and custom training loops. It offers control when a model needs specialised layers or loss functions.

**Example** · Fine-tune an image classifier to sort recyclable packaging. Hold out images of entirely different physical objects from those in training.

**Verify** · Run the saved model in evaluation mode on a fresh process. Check class-level errors, memory use and inference time on the target device.

[Reference](https://docs.pytorch.org/tutorials/) · [↑ Contents](#contents)

### TensorFlow

**Deep learning framework** · TensorFlow supports training and serving numerical models. A reproducible input pipeline helps ensure the deployed model sees the same scaling and feature order used in training.

**Example** · Build a model that forecasts daily bike hires from weather and calendar features. Split records by date so the evaluation represents future use.

**Verify** · Compare the exported model with the training-time predictor on the same feature batch. Check the result against a simple weekly baseline.

[Reference](https://www.tensorflow.org/guide) · [↑ Contents](#contents)

### Jupyter

**Interactive notebook environment** · Jupyter combines executable cells, plots and explanation. It suits exploration when a reader needs to inspect intermediate values and reproduce the reasoning behind a result.

**Example** · Document how subscription retention changes by signup month. Record the data snapshot, cutoff date and handling of incomplete months.

**Verify** · Restart the kernel and run all cells in order. Verify that the final chart and totals reproduce without hidden variables or local-only paths.

[Reference](https://jupyter.org/) · [↑ Contents](#contents)

## Data pipelines

### Databricks

**Data and analytics platform** · Databricks combines managed compute, notebooks, jobs and data access controls for collaborative analytics. Compare the operational benefits against the cost of running a shared platform.

**Example** · A retail team schedules a nightly pipeline that cleans shop transactions and publishes a daily sales table for approved analysts.

**Verify** · Rerun the same business date, inspect duplicates and compare row counts with the source. Check who can read the raw and curated tables.

[Reference](https://docs.databricks.com/aws/en/) · [↑ Contents](#contents)

### PySpark

**Distributed processing API** · PySpark is the Python interface to Apache Spark. It lets data teams describe transformations across partitions. Network shuffles and skewed keys can dominate the runtime.

**Example** · Aggregate hundreds of partitions of parcel events by delivery region. Filter unused columns before joining a regional lookup table.

**Verify** · Inspect the execution plan and the slowest partitions. Compare a small sample with a local calculation before scaling up.

[Reference](https://spark.apache.org/docs/latest/api/python/) · [↑ Contents](#contents)

### Delta tables

**Transactional table format** · Delta tables use a transaction log alongside data files to track consistent versions. They suit pipelines that need controlled updates and reproducible snapshots across multiple readers.

**Example** · Merge corrected shipment events by event ID and sequence number. Record the resulting table version used by the weekly dashboard.

**Verify** · Replay one input batch and ensure counts stay stable. Confirm the prior snapshot remains readable for the agreed retention period.

[Reference](https://docs.delta.io/) · [↑ Contents](#contents)

## Model delivery and monitoring

### MLflow

**Experiment tracking toolkit** · MLflow links a training run to its parameters, metrics and artefacts. Recording the code revision and data version makes comparisons meaningful.

**Example** · Compare two forecasting models on one fixed date range. Log the feature set, error measure and validation window alongside each saved model.

**Verify** · Have a teammate identify the chosen model and reproduce its evaluation from the recorded information alone.

[Reference](https://mlflow.org/docs/latest/ml/tracking/) · [↑ Contents](#contents)

### DVC

**Data versioning tool** · DVC tracks references to datasets and model artefacts alongside source code. Large files can live in separate storage, so a Git checkout alone may not include the underlying data.

**Example** · Version a labelled image dataset and a preprocessing stage. Commit the small metadata files and make the data available through approved storage.

**Verify** · Use a fresh checkout with the right access, retrieve the exact snapshot and rerun the pipeline. Check that sensitive data was never added to Git.

[Reference](https://doc.dvc.org/) · [↑ Contents](#contents)

### KServe

**Model serving platform** · KServe describes model inference services on Kubernetes. It fits teams already operating a cluster that need a repeatable way to deploy, scale and update models.

**Example** · Serve two versions of an image classifier behind a consistent prediction contract. Validate the candidate with a small controlled portion of traffic where supported.

**Verify** · Compare cold-start latency, error rates and resource use. Confirm how to switch traffic back to the known version.

[Reference](https://kserve.github.io/website/) · [↑ Contents](#contents)

### Model deployment and monitoring

**Operational practice** · Model deployment and monitoring link predictions to the model version, input quality and later outcomes. Investigate changes in input distribution and use labelled outcomes to determine whether accuracy fell.

**Example** · After releasing a delivery-time model, monitor missing postcode data immediately. Compare predicted times with actual arrivals once deliveries finish.

**Verify** · Break results down by route and version. Test an alert on delayed labels so the team can distinguish unknown quality from stable quality.

[Reference](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) · [↑ Contents](#contents)

### AWS SageMaker

**Managed machine learning service** · Amazon SageMaker AI provides managed training and inference options. Choose a persistent endpoint for interactive needs or consider batch processing for scheduled predictions.

**Example** · Generate tomorrow’s inventory forecasts in a batch job and write results for the ordering system. Record the model version with each output.

**Verify** · Check that each product receives one forecast, the job finishes before ordering begins and a failed job cannot overwrite the last complete run.

[Reference](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html) · [↑ Contents](#contents)

## Before release

- [SCALE-02 · Move slow work to a background queue](../checklists/production-readiness.md#scale-02-move-slow-work-to-a-background-queue)
- [OPS-01 · Automate backups and prove recovery](../checklists/production-readiness.md#ops-01-automate-backups-and-prove-recovery)
- [OPS-03 · Trace distributed requests with OpenTelemetry](../checklists/production-readiness.md#ops-03-trace-distributed-requests-with-opentelemetry)
- [OPS-07 · Monitor p95 API latency](../checklists/production-readiness.md#ops-07-monitor-p95-api-latency)

[Handbook](../README.md) · [AI Features and Speech](ai-features.md) · [Cloud Infrastructure and Deployment](cloud-and-deployment.md)
