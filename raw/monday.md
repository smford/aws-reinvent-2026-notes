## AWS CDK - Controbuting AI safety tooling to the Iac ecosystem

- only 1/3 ai augmented prs merged, 2/3 discarded
- large prs 
- two things stayed expensive
  - good judgement - would i really built it this way?
  - security and footguns
- challenges around prs aligning with code style and quality

### CDK team has 4 lessons learned from being swarmed by ai generated prs.

#### Lesson 1: build your benchmark
- https:/github.com/aws-bench/aws-bench
- benchmark all modules, constructs, etc.  it increases quality
- cdk blocks - adds an api layer on top of the infrastructure, to allow interactions with agents
- cdk blocks / cdk building blocks - miht possibly answer some part of the problem of ephemeral dev envs, or local dev envs
- benchmarks:
  1. capability
  1. token efficinecy
  1. quality
  1. cycles (developer veolicty perspective)

#### Lesson 2: define your rules for agents
- cdk review skills
- l2 generator
- contribution skills
- pr review skill
- all of the above feed into agents.md
- agents.md
  - principles
  - commands
  - feature flags (but sensitive changes behind feature flags)
  - security rules
  - testing practices
  - pr conventions

#### Lesson 3: protect human time
- aim to ease decision making
- have a pr readiness score
- us ai:
  - regression checks
  - code design and best practices
  - security violations
  - testing coverage
  - docs accuracy and completenetss
  - human audit required

#### Lesson 4: gate the one-way doors
- two-way doors = easy to undo, the agent moves
  - edit code
  - synth, running local checks
  - fix findings, re-run
  - deploy to an isolated dev or non-production account
- one-way door = costly or impossible to undo, a person decides
  - replace or destroy a resource
  - accept a security finds risk
  - shipping breaking change
  - etc


## AWS infrastructure as code: a year in review
- IaC tech:
  - cfn
  - cdk
  - cdk blocks
  - aws sam
- ai agents accelerate whe what of building.  the how deels like an increasing burden
- iac needs to bring simplicity to the agent, and it needs speed (to increase velocity of development), and need to make a safe place for the ai agents to work safely.
- CDK provides sensible degault
- L2 constructs with best practices
 - encryption
 - aim roles and polices
 - security
 - community and aws defaults
- L@ constructs 
- CDK is like safe defaults, which makes it easier for agents to work (the safety aspect)
- ai agents create 4x times number of errors compared to a human, but can do it faster.  make the cycle faster and the ability to speed up remediation - huge benefit.
- ai agents, 30% faaster but at 4x failure rate
- L! constructs: cdk has full coverage of cloud formation constructs
- L2 offers sensible defaults for key resources
- L1 and L2 can be used in CDK apps frictionless
- what is a mixin? aka .with()
- cdk blocks.  each block packages the infrastructure for an app capability, the application code, and local implementation.  aws best practices backed in.  20 blocks in existence at moment.
- start with aws vended blocks, or package your orgs best practices in custom blocks
- build with cloud concepts, not aws service names
- test your application locally
- search for "what is cdk blocks" webpage on aws
- the key thing is it allows for local tests, without an aws account
- AWS IaC Stack
  - cloud formatiom - the engine - provisioning, state, rollback
  - L1 constructs - every aws resource, every property, full ontrol
  - L2 contstructs, smart defaults
  - mixin snap on cross cutting capability and .with
  - cdk blocks - application apabilities
- recent improvements speed up deployment velocity, meaning lower cycle times, and allowing ages to work at high pace.
- some problems surface at the environment level, and 
- "Cloudformation Express Mode" is a new feature
- resource stabilisation
- new ai driven framework to speed handler creation by 80%
- new testing framework to ensure handler quality (RQTS)
- 206 aws resource types across 88 services
- working with hashicorp to bring the ai framework to terraform and pulumi
- aws drift ware change sets
- cloudformation guard
- cloudformation hooks
- added 50 additional rules to "aws managed safety controls".
- 10 data protection controls run in warn mode for all deployments

