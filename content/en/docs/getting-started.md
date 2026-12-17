---
title: Read your first manifest
weight: 10
---
The example below describes two components that use the same login. You can follow it without running a cluster. The sample resource type illustrates the structure and requires a matching provider to deploy.

{{< example >}}

## Trace the connection

1. Find `app-login` in `spec.resources`. Its `providerRef` selects the provider.
2. Follow `api.bindings.database.target.resourceRef` inside `spec.components`. It points to `app-login`.
3. Compare the worker's binding. It references the same resource. Each component selects the configuration slot `main`.

The two bindings express demand for one login. Declaring a second resource would describe a different dependency.

[Explore resources and bindings]({{< relref "concepts" >}})
