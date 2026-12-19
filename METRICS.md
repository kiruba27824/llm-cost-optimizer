\# METRICS.md



\## 1. North Star Metric



\*\*Monthly completed workload analyses by qualified users.\*\*



The main goal of the LLM Cost Optimizer is to help developers and engineering teams understand their LLM spending and identify opportunities to reduce costs.



Completed analyses are more meaningful than page views because they show that users have entered workload information and received a result.



A qualified user is someone who has a genuine LLM workload and completes an analysis using realistic usage information.



\## 2. Three Input Metrics



\### A. Workload Analysis Completion Rate



This measures the percentage of visitors who start entering workload information and successfully complete an analysis.



A low rate may indicate that the form is confusing, takes too long, or contains unnecessary fields.



\### B. Plain-English Intake Success Rate



This measures how often the AI intake feature successfully converts a user's description into valid structured workload data.



It helps identify prompt-quality issues, schema-validation failures, and model availability problems.



\### C. Results-to-Lead Conversion Rate



This measures the percentage of users who voluntarily submit their contact details after viewing their cost analysis.



It helps evaluate whether the calculator attracts companies that may benefit from Meterline's services.



\## 3. What I Would Instrument First



I would start with privacy-conscious event tracking for:



\- Landing-page visits.

\- Workload form started.

\- Manual analysis completed.

\- AI intake requested.

\- AI intake succeeded or failed.

\- Model comparison viewed.

\- Results shared.

\- Lead form submitted.



I would avoid collecting confidential prompts, API keys, or unnecessary personal information.



\## 4. What Would Make Me Change Direction?



If many visitors reach the application but very few complete a workload analysis, I would simplify the input form and improve the first-use experience.



If users complete analyses but do not trust the recommendations, I would prioritise pricing accuracy, source transparency, and clearer explanations of model quality tiers.



If users regularly complete analyses but very few show interest in Meterline, I would reconsider whether the calculator is attracting the right audience or whether the sales message matches their needs.



\## 5. Measurement Philosophy



This is a lead-generation product that users may need only a few times each year. Therefore, daily active users would not be a suitable North Star metric.



I would focus on completed analyses, the quality of the resulting recommendations, and meaningful interest from teams with real LLM spending.



All numbers should be measured using actual application analytics. The targets should be adjusted after observing real user behaviour rather than treating assumptions as proven results.

