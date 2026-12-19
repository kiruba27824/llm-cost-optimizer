\# Model Tier Classification



\## Overview



The LLM Cost Optimizer groups models into three categories:



\- \*\*Small:\*\* Lower-cost models for simple, high-volume tasks.

\- \*\*Mid:\*\* Balanced models for everyday business workloads.

\- \*\*Flagship:\*\* Higher-capability models for complex reasoning and demanding tasks.



These categories are practical selection labels, not guarantees of benchmark performance.



\## 1. Small Tier



Typical workloads:

\- Text classification

\- Customer support FAQs

\- Simple extraction

\- Short summaries

\- Basic content generation



Model families:

\- OpenAI smaller models

\- Anthropic Haiku

\- Google Gemini Flash-Lite

\- Mistral Ministral

\- DeepSeek Flash

\- Smaller hosted open-weight models



\## 2. Mid Tier



Typical workloads:

\- Document summarization

\- Business report generation

\- General coding assistance

\- Multi-step content processing

\- Standard conversational applications



Model families:

\- OpenAI mid-tier models

\- Anthropic Sonnet

\- Google Gemini Flash

\- Mistral Small

\- Hosted medium-sized open-weight models



\## 3. Flagship Tier



Typical workloads:

\- Complex reasoning

\- Advanced coding

\- Technical analysis

\- Complex document understanding

\- Multi-step agent workflows



Model families:

\- OpenAI flagship models

\- Anthropic Opus

\- Google Gemini Pro

\- Mistral Large

\- DeepSeek Pro

\- Large hosted open-weight models



\## Model Selection Methodology



The application uses the following factors when comparing models:



1\. Estimated monthly API cost.

2\. Workload complexity.

3\. Required response quality.

4\. Input and output token volume.

5\. Provider model capabilities.



A cheaper model should not automatically replace a more capable model. Users should evaluate output quality before switching production workloads.



\## Benchmark and Documentation Sources



\- OpenAI: https://developers.openai.com/api/docs/models

\- Anthropic: https://platform.claude.com/docs/en/about-claude/models/overview

\- Google: https://ai.google.dev/gemini-api/docs/models

\- Mistral: https://docs.mistral.ai/models/

\- DeepSeek: https://api-docs.deepseek.com/

\- Together AI: https://www.together.ai/models



\## Important Limitations



Tier assignments are initial classifications based on model positioning and intended use cases. They are not the result of independent benchmark testing.



Actual model suitability depends on the task, evaluation dataset, accuracy requirements, latency and cost.

