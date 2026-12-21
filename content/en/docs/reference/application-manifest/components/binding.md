---
title: Binding
weight: 20
description: Connect a component to a local resource or an application export.
bindingReference: true
---
A Binding connects a component to a resource in this application or to an export from another application.

`haby.dev/v1alpha1` · Four fields, one required

**Path** `spec.components.<component-id>.bindings.<binding-name>`

## Fields

`target`
: **Required.** One [local resource target](#local-resource-target) or [application export target](#application-export-target).

`configurationSlot`
: **Optional.** [Local identifier](#configuration-slot) for a requested configuration profile slot.

`options`
: **Optional.** Extension JSON object for binding options. Defaults to an empty object.

`documentProjections`
: **Optional.** Array of [document projections](#document-projections) with unique items. Defaults to an empty list.


### Configuration slot

A slot name is a manifest-local identifier matching `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`. A slot may be requested by at most one binding within a component. Another component may request the same name. Omitting the field means no requested profile slot. A slot alone grants no access and does not place outputs in configuration documents.

### Document projections

Each projection requires `documentRef`, `path` and `rendererRef`. The first identifies a document in the same component, the second is a nonempty absolute JSON Pointer, and the third identifies its renderer. A binding can be valid without projections. A slot and direct projections can coexist subject to collision checks.

## Target kinds

### Local resource target

Requires `kind` equal to `local-resource` and `resourceRef`, the identifier of a resource in the same application.

### Application export target

Requires `kind` equal to `application-export`, `applicationId`, `exportRef` and `contract`. The target identifies a declared export and its contract. Direct references to another application's internal resource are invalid. Each target shape allows only its own fields.

## Example

The `database` binding of the API component selects `app-login` and requests the slot `main`.

{{< manifest-excerpt api >}}

[Return to comparing both bindings]({{< relref "/docs/getting-started#compare-the-bindings" >}}) in the walkthrough.

## JSON Schema

[Binding schema at 2034646](https://github.com/hamstix/haby/blob/2034646ca055663f32c1331ce118f2b6b1cdf2a9/schemas/application-manifest.v1alpha1.json) · [Manifest contract and guide](https://github.com/hamstix/haby/blob/2034646ca055663f32c1331ce118f2b6b1cdf2a9/docs/architecture/application-manifest-v1alpha1.md#bindings-and-targets)

This reference describes the cited development revision. Verify the schema against the build you use.