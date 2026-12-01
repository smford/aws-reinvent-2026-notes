# Build a fully managed open source observability stack on AWS
Code: COP410-R
Link: https://registration.awsevents.com/flow/awsevents/reinvent2026/eventcatalog/page/eventcatalog?search=COP410-R

Observabilty stack:
- amazon opensearch serverless collection
- opentelemetry
- cloudwatch
- iamazon managed service for prometheus


Security Analytics

New versions of opensearch have created a distribution called "obserbability" which means the ui is tailored for obserbability rather than being generic.

Anomoly alerts
Focast alerts
Token spend alerts


Nice things:
- tracability of ai stuff, showed a nice breakdwon of the prompts, the agents calling the prompts, what part is being processed where and where
- dashboards
- has a "ppl" query language
- ppl allows the agents to do queries themselves, rather than having the agents burn tokens ingesting and processing large amounts of data and searching trhoguh that
- can help identify, surface and even suggest SLOs
- agentic observability with mcp apps (opensearch-observability-mcp-app.html <- find this link in the aws docs)

To do:
1. create an observability stack (managed as one cfn stack)
1. acknowledge iam permissions
1. stack is ready in 8-10mins
1. send things to the end points that it provides
1. 
