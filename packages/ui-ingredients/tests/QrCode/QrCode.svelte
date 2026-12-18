<script lang="ts">
import {QrCode} from '@lib/QrCode/index.js';
let value = $state('invite');
</script>

<QrCode.Root {value}>
	<QrCode.Frame><QrCode.Pattern /></QrCode.Frame>
	<QrCode.DownloadTrigger fileName="invite.png" mimeType="image/png">
		Download
	</QrCode.DownloadTrigger>
</QrCode.Root>
<button type="button" onclick={() => (value = 'updated')}>Regenerate</button>
