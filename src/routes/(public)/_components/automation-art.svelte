<script lang="ts">
	import { onMount } from 'svelte';
	import { Button } from '$lib/ui';
	import { COPY } from '../landing-content';

	const wires = [
		{ path: 'M104 72H130Q148 72 148 90V140Q148 158 166 158H184', delay: -2 },
		{ path: 'M104 158H184', delay: -0.6 },
		{ path: 'M104 244H130Q148 244 148 226V176Q148 158 166 158H184', delay: 0.4 },
		{ path: 'M296 158H314Q332 158 332 140V114Q332 96 350 96H376', delay: 3.2 },
		{ path: 'M296 158H314Q332 158 332 176V210Q332 228 350 228H376', delay: 4.4 }
	];
	let scene: HTMLElement;
	let { paused = $bindable(false) }: { paused?: boolean } = $props();
	let visible = $state(false);
	let ready = $state(false);

	onMount(() => {
		const observer = new IntersectionObserver(([entry]) => {
			visible = !!entry?.isIntersecting;
		});
		observer.observe(scene);
		ready = true;
		return () => observer.disconnect();
	});
</script>

<figure bind:this={scene} class="automation-art" class:paused={paused || !visible}>
	<svg viewBox="0 -30 480 376" role="img" aria-labelledby="automation-title automation-description">
		<title id="automation-title">{COPY.graphic.title}</title>
		<desc id="automation-description">{COPY.graphic.description}</desc>
		<defs>
			<pattern id="art-grid" width="20" height="20" patternUnits="userSpaceOnUse">
				<circle cx="10" cy="10" r=".85" fill="white" opacity=".14" />
			</pattern>
			<linearGradient id="input-surface" x2="0" y2="1">
				<stop stop-color="#343434" /><stop offset="1" stop-color="#222" />
			</linearGradient>
			<radialGradient id="core-light">
				<stop stop-color="var(--color-accent)" stop-opacity=".48" />
				<stop offset="1" stop-color="var(--color-accent)" stop-opacity="0" />
			</radialGradient>
		</defs>
		<rect x="0" y="-30" width="480" height="376" fill="url(#art-grid)" />
		<circle cx="240" cy="158" r="152" fill="url(#core-light)" class="light" />
		<g fill="none" stroke-linecap="round">
			{#each wires as wire (wire.path)}
				<path d={wire.path} stroke="#696969" stroke-width="1.5" />
				<g class="signal" style:--delay={wire.delay + 's'}>
					<path
						d={wire.path}
						pathLength="100"
						stroke="var(--color-accent-bright)"
						stroke-width="3"
						stroke-dasharray="17 200"
						class="tail"
					/>
					<path
						d={wire.path}
						pathLength="100"
						stroke="var(--color-accent-bright)"
						stroke-width="7"
						stroke-dasharray=".1 200"
						class="packet"
					/>
				</g>
			{/each}
		</g>
		<g transform="translate(32 44)"
			><rect width="72" height="56" rx="16" fill="url(#input-surface)" stroke="#525252" /><g
				fill="none"
				stroke="#ededed"
				stroke-width="1.5"
				><rect x="20" y="16" width="32" height="24" rx="4" /><path
					d="M20 23h32M26 19.5h2m3 0h2M26 29h12m-12 5h20"
				/></g
			></g
		>
		<g transform="translate(32 130)"
			><rect width="72" height="56" rx="16" fill="url(#input-surface)" stroke="#525252" /><path
				d="M23 16h26a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H33l-10 7v-7a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4Z"
				fill="none"
				stroke="#ededed"
				stroke-width="1.5"
			/><path d="M27 24h18m-18 6h12" fill="none" stroke="#ededed" stroke-width="1.5" /></g
		>
		<g transform="translate(32 216)"
			><rect width="72" height="56" rx="16" fill="url(#input-surface)" stroke="#525252" /><g
				fill="none"
				stroke="#ededed"
				stroke-width="1.5"
				><rect x="24" y="12" width="24" height="32" rx="4" /><path
					d="M30 20h12m-12 7h12m-12 7h7"
				/></g
			></g
		>
		<rect
			class="core-halo"
			x="172"
			y="90"
			width="136"
			height="136"
			rx="32"
			fill="none"
			stroke="#ff6268"
			stroke-opacity=".8"
		/>
		<rect x="184" y="102" width="112" height="112" rx="24" fill="#fff" />
		<use href="#mark" x="210" y="128" width="60" height="60" color="#d71920" />
		<g class="art-output" transform="translate(376 60)"
			><rect width="72" height="72" rx="16" fill="#f5f5f5" /><g
				fill="none"
				stroke="#171717"
				stroke-width="1.7"
				><path d="m21 27 15-8 15 8v19l-15 8-15-8V27Zm0 0 15 8 15-8M36 35v19m-7-31 15 8" /></g
			><circle class="check" cx="62" cy="8" r="10" fill="#d71920" /><path
				class="check"
				d="m58 8 3 3 5-6"
				fill="none"
				stroke="white"
				stroke-width="1.8"
			/></g
		>
		<g class="art-output document" transform="translate(376 192)"
			><rect width="72" height="72" rx="16" fill="#f5f5f5" /><g
				fill="none"
				stroke="#171717"
				stroke-width="1.7"
				><path d="M25 17h17l9 9v29H25V17Zm17 0v10h9M31 35h14m-14 7h14m-14 7h8" /></g
			><circle class="check" cx="62" cy="8" r="10" fill="#d71920" /><path
				class="check"
				d="m58 8 3 3 5-6"
				fill="none"
				stroke="white"
				stroke-width="1.8"
			/></g
		>
	</svg>
	{#if ready}
		<Button
			variant="ghost"
			class="absolute right-2 bottom-2 size-11 bg-transparent p-0 text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline-white motion-reduce:hidden"
			aria-label={paused ? COPY.graphic.play : COPY.graphic.pause}
			onclick={() => (paused = !paused)}
		>
			<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
				{#if paused}<path d="M3 2L14 8L3 14Z" />{:else}<path
						d="M4 2h2.5v12H4zm5.5 0H12v12H9.5z"
					/>{/if}
			</svg>
		</Button>
	{/if}
</figure>

<style>
	.automation-art {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-card);
		background: var(--color-night);
	}
	.automation-art > svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.signal {
		opacity: 0;
	}
	.core-halo {
		opacity: 0.55;
	}
	@media (prefers-reduced-motion: no-preference) {
		.automation-art {
			--period: 12s;
		}
		.packet,
		.tail {
			animation: travel var(--period) linear var(--delay) infinite;
		}
		.tail {
			--lag: 17px;
			opacity: 0.5;
		}
		.signal {
			animation: transmit var(--period) linear var(--delay) infinite;
		}
		.light,
		.core-halo {
			animation: process var(--period) ease-in-out -2s infinite;
		}
		.check {
			animation: confirm var(--period) ease-in-out -2s infinite;
		}
		.document .check {
			animation-delay: -0.8s;
		}
		.paused :is(.packet, .tail, .signal, .light, .core-halo, .check) {
			animation-play-state: paused;
		}
	}
	/* Path lengths are normalized to 100. Reset each pulse only while invisible. */
	@keyframes travel {
		from {
			stroke-dashoffset: var(--lag, 0px);
		}
		35%,
		to {
			stroke-dashoffset: calc(var(--lag, 0px) - 100px);
		}
	}
	@keyframes transmit {
		0%,
		35%,
		100% {
			opacity: 0;
		}
		4%,
		31% {
			opacity: 1;
		}
	}
	@keyframes process {
		0%,
		20%,
		80%,
		100% {
			opacity: 0.35;
		}
		44%,
		55% {
			opacity: 1;
		}
	}
	@keyframes confirm {
		0%,
		76%,
		100% {
			opacity: 0;
		}
		80%,
		94% {
			opacity: 1;
		}
	}
</style>
