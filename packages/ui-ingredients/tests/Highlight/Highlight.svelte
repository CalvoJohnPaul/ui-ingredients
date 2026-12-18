<script lang="ts">
import {Highlight} from '@lib/Highlight/index.js';
let query = $state('red');
</script>

<input aria-label="Search" bind:value={query}>
<Highlight text="Red, red, blue" {query} ignoreCase matchAll />
