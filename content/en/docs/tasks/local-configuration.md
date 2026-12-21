---
title: Pull local configuration
weight: 10
---
The cited development revision describes this workflow for an existing developer context and a repository that contains a mapping in `.haby/development.json`. Use a matching development build. Developer grants allow reading configuration, including application secrets, across the granted environment. Revocation and expiry stop future requests, and existing downloaded files require separate handling.

1. Verify the selected environment in your personal `~/.haby/dev.yaml`.
2. Check that Git ignores every output file and that none is tracked. Downloaded files can contain credentials.
3. Save any local edits you need. **Each successful pull replaces all selected files in full.**
4. From the repository root, run the command below and then start your service normally.

```shell
habydev pull
```

The files reflect the current Applied generation when saved configuration documents are available. The pull does not prepare new documents. If a change is missing, verify the environment and deployment status before pulling again.

Configuration delivery is a separate step from declaring a [binding]({{< relref "/docs/reference/application-manifest/components/binding" >}}).

[Set up the developer context and project mapping](https://github.com/hamstix/haby/blob/2034646ca055663f32c1331ce118f2b6b1cdf2a9/docs/development/developer-configuration-pull.md)