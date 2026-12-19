\# Test Plan — LLM Cost Optimizer



\## 1. Cost Engine Tests



\### Test 1: Basic cost calculation

Input:

\- Requests: 100,000

\- Input tokens: 1,000

\- Output tokens: 500

\- Input price: $1 per million tokens

\- Output price: $5 per million tokens



Expected result:

\- Input cost: $0.10

\- Output cost: $0.25

\- Total cost: $0.35



\### Test 2: Zero requests

Input:

\- Requests: 0



Expected result:

\- Total cost: $0.00



\### Test 3: Invalid negative input

Input:

\- Requests: -100



Expected result:

\- Validation error.



\### Test 4: Model comparison

Input:

\- Multiple models with different input and output prices.



Expected result:

\- Models are sorted from lowest to highest monthly cost.



\### Test 5: Downgrade recommendation

Input:

\- Current model cost: $50

\- Alternative model cost: $30



Expected result:

\- Monthly savings: $20.



\### Test 6: Optimization calculation

Input:

\- Valid request volume and token counts.

\- Cache, batch and routing rates within allowed limits.



Expected result:

\- Optimized cost is calculated without negative values.



\### Test 7: Prevent double-counting

Input:

\- Cache rate: 30%.

\- Batch rate: 20%.



Expected result:

\- Standard, cached and batch request shares total 100%.

\- The same request is not counted in multiple categories.



\### Test 8: Workload parsing

Input:



```text

Customer support, 100000, 1000, 500

Document summarization, 50000, 2000, 800

```



Expected result:

\- Two valid workloads are returned.



\## 2. LLM Schema Validation Tests



\### Test 9: Valid LLM response



Input:

\- A valid JSON response containing a workloads array.



Expected result:

\- Schema validation succeeds.



\### Test 10: Invalid LLM response



Input:

\- A response with a missing workload name or invalid numeric values.



Expected result:

\- Schema validation fails and an error is returned.



\## 3. API Tests



\### Test 11: Health endpoint



Request:



```text

GET /api/health

```



Expected result:

\- HTTP 200.

\- Status is OK.



\### Test 12: Empty AI description



Request:

\- POST `/api/analyze-workload`

\- Empty description.



Expected result:

\- Request is rejected with HTTP 400.



\## 4. Testing Notes



These cases describe

