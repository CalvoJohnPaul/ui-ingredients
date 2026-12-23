<script lang="ts">
import Metadata from '@components/Metadata.svelte';

let {data} = $props();
</script>

<Metadata doc={data} />

{@html data.content}
