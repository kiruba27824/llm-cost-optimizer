\# LLM Cost Optimizer — Architecture



\## 1. Project Overview



LLM Cost Optimizer is a web application that helps businesses estimate monthly LLM API costs and explore potential cost-saving opportunities.



The application combines a React frontend, Express backend, deterministic cost calculation engine and a local LLM through Ollama.



\## 2. Technology Stack



\### Frontend

\- React

\- Vite

\- JavaScript

\- Tailwind CSS



\### Backend

\- Node.js

\- Express.js

\- Zod validation

\- Ollama local LLM



\### Development Tools

\- Visual Studio Code

\- Git and GitHub

\- npm



\## 3. Architecture Diagram



```text

&#x20;             USER

&#x20;               |

&#x20;               v

&#x20;        REACT FRONTEND

&#x20;               |

&#x20;       -----------------

&#x20;       |               |

&#x20;       v               v

&#x20;  MANUAL INPUT     AI DESCRIPTION

&#x20;       |               |

&#x20;       |               v

&#x20;       |          EXPRESS API

&#x20;       |               |

&#x20;       |               v

&#x20;       |             OLLAMA

&#x20;       |          llama3.2:3b

&#x20;       |               |

&#x20;       |               v

&#x20;       |          JSON RESPONSE

&#x20;       |               |

&#x20;       |               v

&#x20;       |          ZOD VALIDATION

&#x20;       |               |

&#x20;       -----------     |

&#x20;                 |     |

&#x20;                 v     v

&#x20;            COST ENGINE

&#x20;                 |

&#x20;                 v

&#x20;          MODEL COMPARISON

&#x20;                 |

&#x20;                 v

&#x20;          RESULTS DASHBOARD

```



\## 4. Application Data Flow



1\. Users enter workloads manually or describe them in plain English.

2\. The frontend sends AI descriptions to the Express backend.

3\. The backend sends the description to the local Ollama model.

4\. Ollama returns structured JSON.

5\. Zod validates the response.

6\. Users review and edit extracted workloads.

7\. The deterministic cost engine calculates monthly costs.

8\. The frontend displays cost comparisons and recommendations.



\## 5. Cost Calculation



The application calculates costs using published model input and output token prices.



Formula:



```text

Input Cost =

(Requests × Input Tokens × Input Price) / 1,000,000



Output Cost =

(Requests × Output Tokens × Output Price) / 1,000,000



Total Cost = Input Cost + Output Cost

```



The cost engine is independent of the LLM.



\## 6. LLM Cost and Latency



\- LLM runtime: Ollama.

\- Model: llama3.2:3b.

\- Execution: Local machine.

\- API provider charges: No external paid LLM API is used.

\- Request timeout

