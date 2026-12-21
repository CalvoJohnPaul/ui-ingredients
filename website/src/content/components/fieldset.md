---
id: fieldset
title: Fieldset
description: Group related form controls under a shared legend, description, and validation message.
---

<demo>

## Anatomy

<anatomy>

## Usage

Place `Fieldset.Legend` first to give the group an accessible name. Each control still needs its own label.

```svelte
<script>
  import {Fieldset} from 'ui-ingredients';

  let email = $state('');
  let phone = $state('');
</script>

<Fieldset.Root invalid={!email.trim() && !phone.trim()}>
  <Fieldset.Legend>Contact details</Fieldset.Legend>
  <Fieldset.HelperText>Enter an email address or phone number.</Fieldset.HelperText>
  <label>
    <span>Email</span>
    <input type="email" name="email" bind:value={email} />
  </label>
  <label>
    <span>Phone</span>
    <input type="tel" name="phone" bind:value={phone} />
  </label>
  <Fieldset.ErrorText>Both fields are empty.</Fieldset.ErrorText>
</Fieldset.Root>
```

`invalid` controls the group message. Set `invalid` on an individual `Field.Root` to flag a specific control.

### Disabling a group

Set `disabled` on `Fieldset.Root` to disable its controls and exclude their values from form submission. Native controls inside the first legend remain interactive.

Native inputs and components such as `Checkbox.Root`, `Clipboard.Root`, and `ColorPicker.Root` inherit the disabled state directly. Use `Field.Root` when a control needs its own label, helper text, or validation message.

## API Reference

<api>
