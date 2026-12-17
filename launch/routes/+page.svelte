<script lang="ts">
	import { SITE } from '$lib/site';
	import { Card } from '$lib/ui';
	import Arrow from '$lib/components/arrow.svelte';
	import Landing from '../../src/routes/(public)/landing.svelte';
	import { COPY } from '../../src/routes/(public)/landing-content';
	const contacts = [
		[SITE.phoneDisplay, 'tel:' + SITE.phone],
		[SITE.email, 'mailto:' + SITE.email],
		['MAX', SITE.max],
		['Telegram', SITE.telegram.href]
	] as const;
</script>

<Landing direct>
	<section id="brief" class="contact-section" aria-labelledby="brief-title">
		<div class="wrap contact-grid">
			<div class="reveal">
				<h2 id="brief-title" class="contact-title">
					{COPY.brief.titleStart}<br />{COPY.brief.titleMiddle}<br /><em
						>{COPY.brief.titleAccent}</em
					>
				</h2>
				<p class="body-copy mt-8 max-w-sm">{COPY.contactIntro}</p>
			</div>
			<Card class="brief-panel reveal">
				{#each contacts as [label, href] (href)}
					<a
						{href}
						class="flex min-h-16 items-center justify-between gap-3 border-b border-line text-lg font-semibold last:border-0 hover:text-accent sm:text-2xl"
						>{label}<span class="text-accent"><Arrow /></span></a
					>
				{/each}
			</Card>
		</div>
	</section>
</Landing>
