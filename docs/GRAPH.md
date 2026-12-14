# Graph contract v1

The project uses schema `atlas.project/v1`. A node has a stable ID, kind, title and revision. Optional locale is a canonical BCP 47 language tag with explicit ltr/rtl direction; owner and platform are descriptive. IDs use letters, digits, dot, underscore and hyphen, up to 80 characters. Maximum 500 nodes, 4,000 edges; JSON import capped at 1 MiB.

An edge points **from a dependent to its dependency**. Example: {"from":"translation.fr-FR","to":"script","relation":"translated-from","provenance":"declared"}. The reverse traversal follows a changed dependency to affected dependents. Cycles terminate safely; only one shortest path is reported. Provenance can be declared, imported, inferred, validated or overridden; it is a human-supplied label, not a verified certification. Inferred paths require review.

Revision comparisons inspect declared node fields and edges, not file contents. Removed nodes are traced in the old graph, added nodes in the new graph. Review both reports. Revisions should change whenever source content changes.

A release or approval reported as affected requires human review. Atlas never modifies an LMS or invalidates approvals. It cannot identify omitted edges or guarantee impact completeness. Keep sensitive content out of identifiers and metadata.

See [project schema](../schemas/project.schema.json), [example](../examples/project.json) and [engine](../engine/core.mjs).
