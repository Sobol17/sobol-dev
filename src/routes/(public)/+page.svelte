<script lang="ts">
	import Landing from './landing.svelte';
	import Brief from './_components/brief.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<Landing><Brief initialType={data.initialType} /></Landing>
