<script lang="ts">
import {LocaleProvider} from '@lib/LocaleProvider/index.js';
import {Alert} from '@lib/Alert/index.js';
let locale = $state('en-US');
</script>

<LocaleProvider {locale}>
	<Alert.Root><Alert.Title>Notice</Alert.Title></Alert.Root>
</LocaleProvider>
<button type="button" onclick={() => (locale = 'ar-EG')}>Arabic</button>
