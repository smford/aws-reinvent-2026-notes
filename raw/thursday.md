# A day in the life of a serverless builder
- kiro cli
- kiro ide
- kiro plugin for vscode

A workshop on using kiro to build an expense approval systems.  using entirely prompts and serverless principles.

Spec Driven Development:
- 

Look up Agent  Toolkit for AWS
- apparantly a game changer
- `aws configure agent-toolkit`

Agents
- specialised personas
  - specific behaviour, tools, permissions, context
- on-demand usage
  - activate directly to use a specific agent or delegate as a sub-agent
- bundled configuration
  - comvine multiple sills, mcp servers, prompts, and hooks for specialised tools

Vibe coding vs spec driven development
- vibe coding means the ai coding assistant (aica) follows the directions
- whereas with the spec driven development, the agent will think wider and surface other things, that i would not have thought about, and help suggest things.


# Amazon S3 security and access control best practices
ID: STG413
- s3 secure by default
 - bpa enabled by default
 - acls disabled by default
 - all objects now encrypted

## 9 best practices
1. block public access to your data
  - enabled by default for s3 general purpose buckets
  - automatically enable on other resources
  - use cloudfront for all web hosting use cases
1. use account regional bucket namespaces
 - this is to solve the problem of multiple aws accounts accessing one bucket, and a bucket getting squatted on
 - "expected bucket owner feature" should be enabled. `--expected-bucket-owner <ACCOUNT ID>`
 - this should be adopted as best process, perhaps made an scp for Connect/Once
1. by the default encryption
 - aws s3 managed keys SSE-S3
 - aws kms kems, SSE-KMS.  customer or aws managed keys.  cross account shared data only works for customer managed keys
 -  enable bucket-level keys
   - increase performance of encyrption
   - reduces cost of KMS keys significantly
   - can setup a bucket so allow different tennants writing to it to use different keys
   - later on if needing to re-encrypt or change from sse-s3 to sse-kms (or similar), there is an "update object encryption + s3 batch operations" feature.  that allows you to reencrypt the data without touching the metadata tier.  
1. access control at scale
 - iam and bucket policies
  - primiary scaling problem is that s3 bucket policies are 20KB
  - roles have more room to work within.  currently 1k and expandable to 10k
  - works well for rbac based schemes
  - rather than having sub-dirs in buckets with access, consider creating specific buckets instead.  1m buckets per aws account allowed.
 - ABAC
  - attribute based access control
  - aws:ResourceTag/<tag name>
  - needs you to tag resources
  - TagResource api now supported for general purpose buckets
  - supports up to 50 tags per bucket
  - consistent tagging experience across aws resources
  - need to make sure that things are tagged when uploaded to s3
 - S3 access points
  - think of it as a new endpoint to the buckets
  - gets its own dns name.  
  - each access points supports its on access policy, main selling poiint
  - each polcy can have 20kb
  - the new dns points (aliases) replace the bucket name when being referenced
 - S3 access grants
  - allows you to track a persons access through to the the data artefact.  
  - aws sdk plugins for s3 access grants applications 
 - primiary scaling problem is that s3 bucket policies are 20KB, 
1. testing your security configuration
 - build test stacks and iac tools
 - test positive and negative cases
 - re-run tests on every change
1. simplify security with aws organisations
 - use scps
 - use rcps
1. extend data security end-to-end
 - in transit
  - tls1.3
  - PQ-TLS
  - key exchange field in cloud trail
   - cloudtrail visibility in to pq-tls requirements
  - durability in flight.  creates a checksum between client and s3 api, and s3 api to storage.
  - s3 now supports 10 checksum algorithms
1. turn on logging
  - reactive security
  - choice of aws cloudtrail
   - supports all aws services
   - events, filters
  - s3 server access logs
   - s3 specific activity logs
   - pay ONLY for the storage, its free to enable
   - can be delivered to cloudwatch logs
   - parsed in to structured feilds allowing for quick queries in logs insights
   - sql analytics via s3 tables, apache iceburg
   - alarms, dashboards, and more
   - reactive security:
    - forensic audit
    - anomaly and drift detection
    - automated instant remediation
    - search for this url: automatically-scan-for-public-amazon-s3-buckets-and-block-public-access  
  - aws config
  - aws control towel
  - aws guardduty
  - aws security hub
1. plan for durability and recovery
  - should practice recovery
  steps to make more durable:
    - s3 conditional writes
    - s3 object versioning
    - s3 object lock (can create "legal holds" on data).  recently added a variable retention lock - a cool down period.
    - s3 replication
    - aws backup
      - great for the most sensitive data


What should I do now?
1. create buckets in your account regional namespace
1. enable logging of critical buckets
1. update your sdks to get new pq-tls enhancements

Leaders should:
1. use aws organisations to define data perimeter
1. push teams towards the account regional namespace
1. invest in the test stacks and recovery




