<script lang="ts">
import Metadata from '@components/Metadata.svelte';
import Markdown from '@templates/Markdown.svelte';

let {data} = $props();
</script>

<Metadata doc={data} />

<Markdown {...data} />
