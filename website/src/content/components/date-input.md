---
id: date-input
title: Date Input
beta: true
description: Edit the month, day, and year separately in the order used by the selected locale.
---

<demo>

## Anatomy

<anatomy>

## Usage

Use the arrow keys to move between segments and adjust their values. Include `HiddenInput` to submit the formatted date. For a range, set `selectionMode="range"` and render a label, segment group, segments and hidden input for each index (0 and 1). Pass the same `index` to those parts and `api().getSegments({index})`.

```svelte
<script lang="ts">
  import {DateInput} from 'ui-ingredients';
</script>

<DateInput.Root name="arrival" locale="en-US" defaultValue={DateInput.parse(['2026-05-12'])}>
  {#snippet children(api)}
    <DateInput.Label>Enter date</DateInput.Label>
    <DateInput.Control>
      <DateInput.SegmentGroup>
        {#each api().getSegments() as segment}
          <DateInput.Segment {segment} />
        {/each}
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  {/snippet}
</DateInput.Root>
```

## API Reference

<api>
