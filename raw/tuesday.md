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

Traces
Metrics


Nice things:
- tracability of ai stuff, showed a nice breakdwon of the prompts, the agents calling the prompts, what part is being processed where and where
- dashboards
- has a "ppl" query language
- ppl allows the agents to do queries themselves, rather than having the agents burn tokens ingesting and processing large amounts of data and searching trhoguh that
- can help identify, surface and even suggest SLOs
- agentic observability with mcp apps (opensearch-observability-mcp-app.html <- find this link in the aws docs)
- the mcp also allows an engineer to query it from their console, for example with goose, kiro and such
- using this stack, it makes it all composible


Things to create the stack
1. create an observability stack (managed as one cfn stack)
1. acknowledge iam permissions
1. stack is ready in 8-10mins
1. send things to the end points that it provides


Key Takaeaways:
1. end-to-end portability.  opentelemetry to instrument and ingest.  opensearch to operate
1. share the operational burdern.  Run opensource observability under the aws shared responsibility model.
1. Agentic observability built in. trace and evaluations for your agents, in the same store, queried the same way



# Trust in depoth: giving agents more freedom without losing control
Code: AIM2216-SC2

- AWS Greelight announced: https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-p
- automated reasoning
  - goal: when building an agent, putting a thought in to what the agent could do
  - agents need to connect and interface to things, and they can have unintended paths or connections
  - highlights the connections, identifies gaps, and allows the rules to be deployed with the agent for when it runs
  - agents run in strands box.  deny by default approach, runs in agentcore run time.
  - enforcement in agent core gateway
  - enforcement happens outside the agent path, which means that the agent cannot make changes that effect the guardrails and the enforcement
- alot of this is around trust, building it, maintaining it.  a trust and transperancy layer.
- greenlightL a new automated reasoning service within bounds
- guardrails and greenlight are differnt
- gaurdrails run at the model and content layers,: filters input and output.  e.g. prevents profanity in chat bots.  
- access behaviour content levels.  greenlight works at the behaviour level.  helps to write the rules that goven the behaviour of the agent. 
- when is an agent the right tool?
  1. are steps known in advance?
     - yes: use ordinary software
     - no: can you name its job, its tools and its limits?
        - yes: a scoped agent
        - no: no ready to run alone
- need to have truth statements to form reasoning
- automated reasoning is useful in complex areas, aws talked about them using it to handle tax calculations for each item, each country, each juristriction, etc.  2m tax rule lines, and they use automated reasoning to help process and check that it means they are tax compliant
- give greenlight context and scope to the agents
- what is an agents job, and what does the agent need to do its job properly
- llms ease use walking through the process
- automated reasoning and llms work together
- bedrock gaurdrails, how are they different?
- the "a-b-c's" of greenlight:
  - access (permissions) what agent can access
  - behaviour
  - content: where gaurdrails come in to play - for input and output
- tip: every time the agent is run, re-eat the traces, to allow the agent to learn and become a bit more deterministic over time.
- Four questions to ask your teams about any agent:
  1. are we giving agents only the tools their job needs?
  1. what permissions does each agent have, and why?
  1. what keeps the agents agents actions in bounds whilst it runs
  1. what can we see about what it did?
- greelight gives us a safety envelop.  agents behaviours drift over time, greenlight is the non-negotiable parts.  "Eval" observability and allows improvement to the agent.




# From vibe coding to agentic engineering at scale
Tips to automating the process
1. automated reviews
  - code reviewers - use two different models
  - design reviewer
  - first principles reviewed - is it needed at all
  - ux reviewer, with screenshots
  - security
these reviewes all have a vote, which discerns pr readiness.  if passes, it gets merged.  if fails cycle around fix-reply-push then review again
1. test everything.  we cant read every change, we can test all of them though
1. build to maintain. have a loop/agentic that reviews the code and tries to delete old code.  align the code with product vision: dont let the customers get lots in the noise.
1. verify continuously.  have the agent drive the app and test it.
1. security scans: every hour against saecurity guidance, every date appec agent scan.  always on pentest bot.
- adversorial agents
- reviews of architecture, functional, security, semsntic, formal verification.  
- formal vertification means that it tests for important tests, because in reality all permuations of tests are not possible. t he formal vertification is when they define the important, inflexible, non-negotiable aspects and types of tests that must pass

Types of tests:
1. unit: functiosn and modules
1. integratoin: the interface and the agent protocol
1. end to end: the real app, drive like a user
1. visual: screenshots against the last approved look
1. scenarios: full user journeys
1. live mode: launch and chat with a real model
1. performance: sstartup, memory and render speed
1. fuzzing: shove random stuff in to see how it behave

how to score the agents code:
: what we score : weighting :
function complexity: 20
rule-breaking dependencies: 15
untyped typescript: 15
code crossing layers: 10
dependency cycles: 10
duplicated code: 10
lines of the file size limit: 10
oversized files: 5
broken imports: 5

- agent smoke tests: tkes the release candidate of the day and runs smoke tests on it.  kiro in headless mode, working through user scenarios.
- Evals: run real terminal tasks, scored and checked for regressions. 

- using ai means building fast, has consequences.
  - shipping more means fixing more
  - the problem isnt the volume of code or pr, but rather that the tests, controls, gaurdrailes arent keeping up. so its beneficial to invest in the tests, policies.

- low risk process:
  - agents ingest the issues, and if it discerns it is low risk, it will fix and raise a pr.  if it is not low risk, humans get involved.

 
