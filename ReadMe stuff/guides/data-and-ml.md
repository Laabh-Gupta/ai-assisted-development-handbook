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

**Numerical library** · Calculate with a whole row, column or grid of numbers at once in Python.

**How it works** · Imagine a grid with one day per row and one hour per column. Reading across gives you the average for each day. Reading down gives you the typical value for that hour. Leave out a missing measurement on purpose so it does not accidentally count as zero.

**Technical detail** · NumPy represents numerical data as arrays. Vectorised operations can replace repeated Python loops, but shape and data type determine how values combine.

**Example** · Store hourly sensor readings in a matrix with one row per day. Compute a daily mean along the hour axis while handling missing values explicitly.

**Verify** · Calculate one day by hand. Test an entirely missing row, a partial day and a changed input shape to catch accidental broadcasting.

[Reference](https://numpy.org/doc/stable/) · [↑ Contents](#contents)

### pandas

**Tabular data library** · Work with spreadsheet-like tables in Python to clean up records and answer questions.

**How it works** · A sales sheet might hold customer numbers while another sheet holds regions. Match the numbers, group the orders by region and add the amounts. Check that each number occurs only once in the customer list. A duplicate can make one order appear twice in the total.

**Technical detail** · pandas helps clean, join and aggregate labelled tables in Python. It is a good fit for data that fits comfortably in memory and needs interactive exploration.

**Example** · Join orders to a customer table, group by region and report weekly revenue. Use merge validation to detect duplicate customer keys.

**Verify** · Reconcile revenue before and after the join. Count unmatched rows and decide how to report missing regions explicitly.

[Reference](https://pandas.pydata.org/docs/) · [↑ Contents](#contents)

### OpenCV

**Computer vision library** · Use code to find shapes, edges and other useful details in a picture.

**How it works** · A document scanner can find the four corners of a receipt in a photo taken at an angle. It uses those corners to straighten the page into a rectangle. If one corner is in shadow, show the suggested outline so the person can adjust it before saving.

**Technical detail** · OpenCV provides image and video operations such as colour conversion, geometric transforms, contours and feature detection. A simple geometric method can solve many well-controlled imaging tasks.

**Example** · Find the four edges of a document photographed on a table, then apply a perspective transform to make a rectangular preview.

**Verify** · Test a dark surface, a page with a missing corner and strong glare. Preserve the original and offer manual adjustment when the detection is uncertain.

[Reference](https://docs.opencv.org/4.x/) · [↑ Contents](#contents)

### scikit-learn

**Machine learning library** · Teach a program to recognise patterns in examples and check its answers on cases it has never seen.

**How it works** · Give the program past repair requests labelled Plumbing or Electrical. Save a different group of requests for the final check. Messages about the same leak belong together so the program cannot get an easy score by remembering a near-copy of the test question.

**Technical detail** · Scikit-learn provides estimators, preprocessing pipelines and model selection tools. Fit preprocessing only on training data to prevent information leaking into evaluation.

**Example** · Train a baseline classifier that sorts maintenance requests by trade. Group messages from the same incident together when splitting examples.

**Verify** · Compare against predicting the majority class. Inspect errors on a held-out set and confirm the feature extractor learned only from training records.

[Reference](https://scikit-learn.org/stable/common_pitfalls.html) · [↑ Contents](#contents)

### PyTorch

**Deep learning framework** · Build a model that learns from examples by adjusting small numbers inside it after each attempt.

**How it works** · Imagine sorting bottles and boxes from photographs. Each wrong guess gives the model a way to adjust. Check it on photos of different physical objects in different lighting. That helps you see whether it learned about packaging or simply remembered one familiar bottle.

**Technical detail** · PyTorch supports tensor computation, automatic differentiation and custom training loops. It offers control when a model needs specialised layers or loss functions.

**Example** · Fine-tune an image classifier to sort recyclable packaging. Hold out images of entirely different physical objects from those in training.

**Verify** · Run the saved model in evaluation mode on a fresh process. Check class-level errors, memory use and inference time on the target device.

[Reference](https://docs.pytorch.org/tutorials/) · [↑ Contents](#contents)

### TensorFlow

**Deep learning framework** · Train a model to turn inputs such as the weather and day of the week into a prediction.

**How it works** · A bike hire shop can use earlier days to learn how rain and weekends affect demand. Set aside the most recent weeks and pretend you are planning each day before it starts. Only use information you would have had then. Compare each forecast with what actually happened.

**Technical detail** · TensorFlow supports training and serving numerical models. A reproducible input pipeline helps ensure the deployed model sees the same scaling and feature order used in training.

**Example** · Build a model that forecasts daily bike hires from weather and calendar features. Split records by date so the evaluation represents future use.

**Verify** · Compare the exported model with the training-time predictor on the same feature batch. Check the result against a simple weekly baseline.

[Reference](https://www.tensorflow.org/guide) · [↑ Contents](#contents)

### Jupyter

**Interactive notebook environment** · Combine notes, small pieces of code and their results in one working notebook.

**How it works** · Run a calculation in a block called a cell. The answer appears beside the explanation. If you change an earlier cell, the answers below may still show the old result. Restarting and running the whole notebook in order checks that someone else can follow your work.

**Technical detail** · Jupyter combines executable cells, plots and explanation. It suits exploration when a reader needs to inspect intermediate values and reproduce the reasoning behind a result.

**Example** · Document how subscription retention changes by signup month. Record the data snapshot, cutoff date and handling of incomplete months.

**Verify** · Restart the kernel and run all cells in order. Verify that the final chart and totals reproduce without hidden variables or local-only paths.

[Reference](https://jupyter.org/) · [↑ Contents](#contents)

## Data pipelines

### Databricks

**Data and analytics platform** · Give a team a shared place to prepare large amounts of data and run jobs on a schedule.

**How it works** · A chain of shops sends receipts every night. A job checks the files, separates bad entries, and makes a sales table for authorised analysts. Keeping the steps and their run history together helps the team find the first problem when a morning report is missing.

**Technical detail** · Databricks combines managed compute, notebooks, jobs and data access controls for collaborative analytics. Compare the operational benefits against the cost of running a shared platform.

**Example** · A retail team schedules a nightly pipeline that cleans shop transactions and publishes a daily sales table for approved analysts.

**Verify** · Rerun the same business date, inspect duplicates and compare row counts with the source. Check who can read the raw and curated tables.

[Reference](https://docs.databricks.com/aws/en/) · [↑ Contents](#contents)

### PySpark

**Distributed processing API** · Split a large data job into smaller pieces that several computers can work on together.

**How it works** · To count deliveries, each worker can count parcels in a portion of the records. The counts for each region are then combined. Moving records between machines takes time, so discard columns and rows you will never use before asking the workers to combine them.

**Technical detail** · PySpark is the Python interface to Apache Spark. It lets data teams describe transformations across partitions. Network shuffles and skewed keys can dominate the runtime.

**Example** · Aggregate hundreds of partitions of parcel events by delivery region. Filter unused columns before joining a regional lookup table.

**Verify** · Inspect the execution plan and the slowest partitions. Compare a small sample with a local calculation before scaling up.

[Reference](https://spark.apache.org/docs/latest/api/python/) · [↑ Contents](#contents)

### Delta tables

**Transactional table format** · Keep a history of changes to a shared data table so you can trace where a report came from.

**How it works** · A parcel might be marked late and corrected the next day. Match the correction to the same event and check which update is newer. Record the version of the table used in each report. That lets you explain why two reports differ while the earlier version is still available.

**Technical detail** · Delta tables use a transaction log alongside data files to track consistent versions. They suit pipelines that need controlled updates and reproducible snapshots across multiple readers.

**Example** · Merge corrected shipment events by event ID and sequence number. Record the resulting table version used by the weekly dashboard.

**Verify** · Replay one input batch and ensure counts stay stable. Confirm the prior snapshot remains readable for the agreed retention period.

[Reference](https://docs.delta.io/) · [↑ Contents](#contents)

## Model delivery and monitoring

### MLflow

**Experiment tracking toolkit** · Keep a record of experiments so you can compare models and find the one that produced a result.

**How it works** · For every forecast, save which data you used, which settings you tried and how far the answers were from the real numbers. Compare runs on the same dates using the same measure. Then a teammate can trace the winning result back to its exact setup.

**Technical detail** · MLflow links a training run to its parameters, metrics and artefacts. Recording the code revision and data version makes comparisons meaningful.

**Example** · Compare two forecasting models on one fixed date range. Log the feature set, error measure and validation window alongside each saved model.

**Verify** · Have a teammate identify the chosen model and reproduce its evaluation from the recorded information alone.

[Reference](https://mlflow.org/docs/latest/ml/tracking/) · [↑ Contents](#contents)

### DVC

**Data versioning tool** · Keep track of large datasets alongside the code that uses them without putting every big file into Git.

**How it works** · A small record in the project points to a particular copy of the data in storage. Change a group of labels and the record changes too. A teammate with access can pick the earlier record, retrieve the earlier data and repeat the calculation.

**Technical detail** · DVC tracks references to datasets and model artefacts alongside source code. Large files can live in separate storage, so a Git checkout alone may not include the underlying data.

**Example** · Version a labelled image dataset and a preprocessing stage. Commit the small metadata files and make the data available through approved storage.

**Verify** · Use a fresh checkout with the right access, retrieve the exact snapshot and rerun the pipeline. Check that sensitive data was never added to Git.

[Reference](https://doc.dvc.org/) · [↑ Contents](#contents)

### KServe

**Model serving platform** · Make a trained model available to other apps through a service running on Kubernetes.

**How it works** · A photo app sends a picture in an agreed format and receives a prediction. When the service supports it, the team can try a new model on a small share of requests and compare errors with the old version. Customers can keep using the same request format.

**Technical detail** · KServe describes model inference services on Kubernetes. It fits teams already operating a cluster that need a repeatable way to deploy, scale and update models.

**Example** · Serve two versions of an image classifier behind a consistent prediction contract. Validate the candidate with a small controlled portion of traffic where supported.

**Verify** · Compare cold-start latency, error rates and resource use. Confirm how to switch traffic back to the known version.

[Reference](https://kserve.github.io/website/) · [↑ Contents](#contents)

### Model deployment and monitoring

**Operational practice** · Put a trained model to work and keep checking that its answers remain useful.

**How it works** · A delivery estimate can go wrong before a customer notices. Look for missing postcodes as soon as requests arrive, then compare the promised times with the real arrivals later. Watching both signals helps the team tell a data problem from a change in delivery patterns.

**Technical detail** · Model deployment and monitoring link predictions to the model version, input quality and later outcomes. Investigate changes in input distribution and use labelled outcomes to determine whether accuracy fell.

**Example** · After releasing a delivery-time model, monitor missing postcode data immediately. Compare predicted times with actual arrivals once deliveries finish.

**Verify** · Break results down by route and version. Test an alert on delayed labels so the team can distinguish unknown quality from stable quality.

[Reference](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) · [↑ Contents](#contents)

### AWS SageMaker

**Managed machine learning service** · Use Amazon’s managed tools to train a model or run predictions without managing each machine yourself.

**How it works** · A shop that orders stock once a day can prepare tomorrow’s forecasts together in a scheduled job. An app that needs an immediate answer may choose a service that stays ready for requests. Compare how long people can wait, how often the job runs and what it costs to keep it available.

**Technical detail** · Amazon SageMaker AI provides managed training and inference options. Choose a persistent endpoint for interactive needs or consider batch processing for scheduled predictions.

**Example** · Generate tomorrow’s inventory forecasts in a batch job and write results for the ordering system. Record the model version with each output.

**Verify** · Check that each product receives one forecast, the job finishes before ordering begins and a failed job cannot overwrite the last complete run.

[Reference](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html) · [↑ Contents](#contents)

## Before release

- [SCALE-02 · Move slow work to a background queue](../checklists/production-readiness.md#scale-02-move-slow-work-to-a-background-queue)
- [OPS-01 · Automate backups and prove recovery](../checklists/production-readiness.md#ops-01-automate-backups-and-prove-recovery)
- [OPS-03 · Trace distributed requests with OpenTelemetry](../checklists/production-readiness.md#ops-03-trace-distributed-requests-with-opentelemetry)
- [OPS-07 · Monitor p95 API latency](../checklists/production-readiness.md#ops-07-monitor-p95-api-latency)

[Handbook](../README.md) · [AI Features and Speech](ai-features.md) · [Cloud Infrastructure and Deployment](cloud-and-deployment.md)
