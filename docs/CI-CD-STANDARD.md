# CI/CD migration

Development pull requests and pushes run complete tests on GitHub-hosted standard runners with read-only repository access. No artifacts are uploaded to GitHub.

This change pauses the legacy direct SSH deployment. Before merging, identify and verify a distinct DEV target, provision restricted build and deploy identities, and install the protected server-side pull broker. The broker must verify the merged PR review and exact successful hosted CI run, build locally, verify SHA-256, back up, publish and check health. Use a seven-day retention policy that preserves active and recovery packages.

TEST and PROD require separate targets, credentials and authorization. Production deployment is outside this migration. Never run PR code on a deployment host. Keep the organization spending limit at zero with stop-usage enabled.
