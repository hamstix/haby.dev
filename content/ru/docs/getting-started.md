---
englishSource: e8b59e71d7815266c143f4333b028c2e3a00661e
title: Ваш первый манифест
weight: 10
description: Проследите, как два компонента используют одну учётную запись и как Haby связывает приложение с необходимыми ресурсами.
tutorial: true
---
Проследите, как два компонента используют одну учётную запись базы данных и как Haby связывает приложение с необходимыми ресурсами.

{{< tutorial-note >}}

## Проследите связь {#trace-the-connection}

API и фоновому обработчику необходим доступ к базе данных. У каждого есть привязка с именем `database`. Обе привязки указывают на один ресурс — `app-login`.

{{< binding-diagram >}}

## Найдите ресурс {#find-the-resource}

Начните с `spec.resources`. Ключ `app-login` задаёт имя зависимости внутри приложения. Поле `providerRef` выбирает псевдоним провайдера в целевом окружении.

{{< manifest-excerpt resources >}}

Манифест задаёт имя учётной записи, не сохраняя пароль.

## Сравните привязки {#compare-the-bindings}

Сравните `target.resourceRef` в привязках API и фонового обработчика. Обе ссылаются на ключ ресурса из `spec.resources`.

{{< manifest-excerpt bindings >}}

{{< localized-link "/docs/reference/application-manifest/components/binding#local-resource-target" "kind" "code" >}}
: `local-resource` указывает на ресурс этого приложения.

{{< localized-link "/docs/reference/application-manifest/components/binding#local-resource-target" "resourceRef" "code" >}}
: `app-login` выбирает один и тот же ресурс для обоих компонентов.

{{< localized-link "/docs/reference/application-manifest/components/binding#configuration-slot" "configurationSlot" "code" >}}
: Каждый компонент запрашивает собственный слот с именем `main`.

## Проверьте себя {#check-your-understanding}

Сколько объявлений ресурса для учётной записи содержит этот манифест?

{{< tutorial-check >}}

## Что дальше? {#what-happens-next}

Для приложения, которое можно развернуть, проверьте план для целевого окружения. Фиксация плана записывает желаемое поколение. После выполнения проверьте поколение Applied и работу сервиса. В этом учебном примере нет инструкций по развёртыванию.

{{< localized-link "/docs/reference/application-manifest/components/binding" "Изучите справочник Binding" >}}, чтобы узнать точный контракт. {{< localized-link "/docs/concepts" "Разберитесь в ресурсах и привязках" >}}, чтобы понять их взаимосвязь.

{{< manifest-excerpt full >}}
