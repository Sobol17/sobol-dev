<script lang="ts">
	import { onMount } from 'svelte';
	import { SITE } from '$lib/site';
	import SeoHead from '$lib/components/seo-head.svelte';
	import { LABELS } from './landing-content';
	import Hero from './_components/hero.svelte';
	import Cases from './_components/cases.svelte';
	import Benefits from './_components/benefits.svelte';
	import Services from './_components/services.svelte';
	import Partnership from './_components/partnership.svelte';
	import Process from './_components/process.svelte';
	import Faq from './_components/faq.svelte';
	import type { Snippet } from 'svelte';
	let { children, direct = false }: { children: Snippet; direct?: boolean } = $props();
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let cleanup: (() => void) | undefined;
		let active = true;
		let frame: number | undefined;
		const root = document.documentElement;
		// ScrollTrigger's first refresh can interrupt a smooth anchor jump mid-scroll.
		root.classList.add('preparing-motion');
		const finish = () => root.classList.remove('preparing-motion');
		import('./_components/motion')
			.then(({ mountMotion }) => {
				if (!active) return;
				cleanup = mountMotion();
				frame = requestAnimationFrame(finish);
			})
			.catch(() => {
				if (active) finish();
			});
		return () => {
			active = false;
			if (frame !== undefined) cancelAnimationFrame(frame);
			finish();
			cleanup?.();
		};
	});
</script>

<SeoHead
	title={`${SITE.name} · ${LABELS.metaTitle}`}
	description={LABELS.metaDescription}
	image="/og-home.png"
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: SITE.name,
		email: SITE.email,
		sameAs: [SITE.telegram.href],
		description: LABELS.metaDescription
	}}
/>
<Hero /><Cases {direct} /><Benefits /><Services {direct} /><Partnership /><Process /><Faq
/>{@render children()}
