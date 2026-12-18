<script lang="ts">
import {Avatar} from '@lib/Avatar/index.js';
let src = $state(
	`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><circle cx="20" cy="20" r="20"/></svg>')}`,
);
</script>

<Avatar.Root>
	<Avatar.Image {src} alt="Ada Lovelace" />
	<Avatar.Fallback>{Avatar.initials('Ada Byron Lovelace')}</Avatar.Fallback>
</Avatar.Root>
<button type="button" onclick={() => (src = 'data:image/png;base64,broken')}>
	Break image
</button>
