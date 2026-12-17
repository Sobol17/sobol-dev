<script lang="ts">
	import type { Snippet } from 'svelte';
	import { SITE } from '$lib/site';
	import SeoHead from '$lib/components/seo-head.svelte';
	let { children, title }: { children: Snippet; title: string } = $props();
</script>

<SeoHead title={title + ' · ' + SITE.name} description={title + ' на сайте «' + SITE.name + '»'} />
<article class="wrap py-16 md:py-24">
	<div class="mx-auto prose max-w-[62ch] prose-headings:tracking-tight prose-a:underline-offset-4">
		<a href="/">← На главную</a>
		<h1 class="mt-8 text-3xl leading-tight sm:text-5xl">{title}</h1>
		<p class="text-sm text-muted">Редакция от 17 декабря 2026 года</p>
		{@render children()}
		<h2>Контакты оператора</h2>
		<p>
			{SITE.operator}<br />ИНН {SITE.inn}<br />ОГРНИП {SITE.ogrnip}<br />
			<a href={'mailto:' + SITE.email}>{SITE.email}</a><br />
			<a href={'tel:' + SITE.phone}>{SITE.phoneDisplay}</a>
		</p>
	</div>
</article>
