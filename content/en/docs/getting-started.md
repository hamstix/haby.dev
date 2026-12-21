---
title: Read your first manifest
weight: 10
description: Follow two components to a single login and see how Haby connects an application to the resources it needs.
tutorial: true
---
Follow two components to a single database login and see how Haby connects an application to the resources it needs.

{{< tutorial-note >}}

## Trace the connection

The API and the background worker both need database access. Each has a binding named `database`. Both bindings point to the same resource, `app-login`.

{{< binding-diagram >}}

## Find the resource

Start in `spec.resources`. The key `app-login` names a dependency within the application. The `providerRef` field selects the provider alias in the target environment.

{{< manifest-excerpt resources >}}

The manifest names the login without storing a password.

## Compare the bindings

Compare `target.resourceRef` in the API and worker bindings. Both refer to the resource key you found under `spec.resources`.

{{< manifest-excerpt bindings >}}

[`kind`]({{< relref "/docs/reference/application-manifest/components/binding#local-resource-target" >}})
: `local-resource` points to a resource in this application.

[`resourceRef`]({{< relref "/docs/reference/application-manifest/components/binding#local-resource-target" >}})
: `app-login` selects the same resource for both components.

[`configurationSlot`]({{< relref "/docs/reference/application-manifest/components/binding#configuration-slot" >}})
: Each component requests its own slot named `main`.


## Check your understanding

How many resource declarations for the login does this manifest contain?

{{< tutorial-check >}}

## What happens next?

For a deployable application, review a plan for the target environment. Committing a plan records the desired generation. Execution is followed by checking the Applied generation and verifying the service. This reading example has no deployment instructions.

[Read the Binding reference]({{< relref "/docs/reference/application-manifest/components/binding" >}}) for the precise contract. [Explore resources and bindings]({{< relref "concepts" >}}) to learn how the pieces fit together.

{{< manifest-excerpt full >}}