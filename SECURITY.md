# Security policy

Early release. Use fictional or approved redacted metadata. The browser performs analysis locally, does not call AI services, and does not persist project input. Project JSON is treated as data. The engine has explicit operation dispatch, bounded inputs, validated enums, Maps for node indexes and no code execution. The UI uses textContent and local assets with restrictive CSP. CSV export mitigates common spreadsheet formula injection patterns; review exports before opening or sharing.

The command-line interface reads bounded stdin. No third-party npm packages are required. CI uses pinned action SHAs, read-only permissions and disabled install scripts. Dependabot checks action and npm updates. Dependency review runs on pull requests. Owner must separately enable CodeQL default setup, secret scanning and push protection in GitHub; do not add a conflicting CodeQL workflow. Branch protection is an owner-managed setting. Successful tests or scans do not prove zero vulnerabilities.

Report suspected vulnerabilities privately through GitHub private vulnerability reporting if enabled, or contact the maintainer privately. Do not include real learner information or credentials in reports. No independent penetration testing, live browser accessibility audit or security certification is claimed.
