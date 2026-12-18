<script lang="ts">
import {Marquee} from '@lib/Marquee/index.js';
</script>

<Marquee.Root pauseOnInteraction side="start" spacing="8px">
	<Marquee.Viewport>
		<Marquee.Content>
			{#each ['Updates', 'Offers', 'News'] as name}
				<Marquee.Item>{name}</Marquee.Item>
			{/each}
		</Marquee.Content>
	</Marquee.Viewport>
</Marquee.Root>
