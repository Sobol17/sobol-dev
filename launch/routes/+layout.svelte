<script lang="ts">
	import '../../src/app.css';
	import type { Snippet } from 'svelte';
	import { SITE } from '$lib/site';
	import PublicShell from '$lib/components/public-shell.svelte';
	let { children }: { children: Snippet } = $props();
</script>

<PublicShell>
	{#snippet legal()}
		<div class="grid gap-6 border-t border-line py-8 text-sm leading-6 md:grid-cols-2">
			<div>
				<p class="font-semibold">{SITE.operator}</p>
				<p class="text-muted">ИНН {SITE.inn} · ОГРНИП {SITE.ogrnip}</p>
				<div class="mt-3 flex flex-wrap gap-x-6 gap-y-2">
					<a href={'mailto:' + SITE.email}>{SITE.email}</a><a href={'tel:' + SITE.phone}
						>{SITE.phoneDisplay}</a
					>
				</div>
			</div>
			<nav
				aria-label="Документы"
				class="flex flex-col items-start gap-3 underline underline-offset-4 md:items-end"
			>
				<a href="/privacy/">Политика конфиденциальности</a>
				<a href="/consent/">Согласие на обработку персональных данных</a>
			</nav>
		</div>
	{/snippet}
	{@render children()}
</PublicShell>
