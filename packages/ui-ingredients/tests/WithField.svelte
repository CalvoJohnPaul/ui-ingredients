<script lang="ts">
import {Field} from '@lib/Field/index.js';
import type {Component} from 'svelte';

let {Fixture}: {Fixture: Component} = $props();
const params = new URLSearchParams(location.search);
let invalid = $state(false);
let readOnly = $state(false);
</script>

<Field.Root
	required
	{invalid}
	{readOnly}
	ids={{control: 'field-control', label: 'field-label'}}
>
	{#if params.has('label')}
		<Field.Label>Size</Field.Label>
	{/if}
	<Fixture />
	<Field.HelperText>Choose a value.</Field.HelperText>
	<Field.ErrorText>Check your value.</Field.ErrorText>
</Field.Root>
<button type="button" onclick={() => (invalid = !invalid)}>
	Toggle validation
</button>
<button type="button" onclick={() => (readOnly = !readOnly)}>
	Toggle read-only
</button>
