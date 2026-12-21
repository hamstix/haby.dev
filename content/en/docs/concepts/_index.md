---
title: Concepts
weight: 20
---

## Application and component

An Application groups the components you deploy and the resources they use. A component can be an API or a background worker.

## Resource and binding

A Resource describes a dependency. A Binding connects a component to a target. A local binding points to a resource in the same Application. An export binding can reference a shared output from another Application in the same environment when the provider and policy allow it. See the [Binding reference]({{< relref "/docs/reference/application-manifest/components/binding" >}}) for exact fields and target kinds.

[Follow a binding through the example manifest]({{< relref "/docs/getting-started" >}}).

## Plan and generation

A Plan captures proposed changes and their inputs. Committing a plan records the desired generation. Check the Applied generation to see which configuration is available for [local development]({{< relref "/docs/tasks/local-configuration" >}}).