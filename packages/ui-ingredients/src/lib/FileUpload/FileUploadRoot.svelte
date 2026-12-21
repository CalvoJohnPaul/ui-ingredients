<!--
@component
Selects files and lists the accepted items for removal.

```svelte
<script lang="ts">
  import {FileUpload} from 'ui-ingredients';
</script>

<FileUpload.Root name="photos" accept="image/*" maxFiles={3}>
  {#snippet children(api)}
    <FileUpload.HiddenInput />
    <FileUpload.Trigger>Choose photos</FileUpload.Trigger>
    <FileUpload.ItemGroup>
      {#each api().acceptedFiles as file}
        <FileUpload.Item {file}>
          <FileUpload.ItemName />
          <FileUpload.ItemDeleteTrigger>Remove</FileUpload.ItemDeleteTrigger>
        </FileUpload.Item>
      {/each}
    </FileUpload.ItemGroup>
  {/snippet}
</FileUpload.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateFileUploadProps,
	type CreateFileUploadReturn,
	createFileUpload,
} from './createFileUpload.svelte.js';
import {setFileUploadContext} from './FileUploadContext.svelte.js';

export interface FileUploadProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateFileUploadReturn>,
		SetOptional<CreateFileUploadProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: FileUploadProps = $props();

let createFileUploadPropKeys = defineKeyset<CreateFileUploadProps>()([
	'name',
	'ids',
	'translations',
	'accept',
	'disabled',
	'required',
	'allowDrop',
	'maxFileSize',
	'minFileSize',
	'maxFiles',
	'preventDocumentDrop',
	'validate',
	'defaultAcceptedFiles',
	'acceptedFiles',
	'onFileChange',
	'onFileAccept',
	'onFileReject',
	'capture',
	'directory',
	'invalid',
	'readOnly',
	'transformFiles',
	'locale',
	'id',
]);

let [createFileUploadProps, localProps] = $derived(
	splitProps(props, createFileUploadPropKeys),
);

let id = $props.id();
let fileUpload = createFileUpload(() => ({id, ...createFileUploadProps}));
let mergedProps = $derived(mergeProps(fileUpload().getRootProps(), localProps));

setFileUploadContext(fileUpload);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, fileUpload)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(fileUpload)}</div>
{/if}
