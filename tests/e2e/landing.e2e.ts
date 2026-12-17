import { expect, test } from '@playwright/test';
test('navigation, examples and primary CTA lead to their sections', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'ЗвеноЛаб. Создаем автоматизации для вашего бизнеса'
	);
	await expect(page.locator('#benefits')).not.toContainText('Бизнесу нужен результат');
	await expect(page.locator('.hero-description')).toHaveText(
		'Создаём сайты, CRM и ИИ‑агентов, которые сделают жизнь вашего бизнеса лучше.'
	);
	for (const [name, id] of [
		['Польза для бизнеса', 'benefits'],
		['Решения', 'services'],
		['Примеры', 'cases'],
		['Как работаем', 'process']
	]) {
		await page.locator('header').getByRole('link', { name, exact: true }).click();
		await expect(page.locator(`#${id}`)).toBeInViewport();
	}
	await page.getByText('Сколько стоит проект?', { exact: true }).click();
	await expect(page.getByText('Стоимость зависит от сценариев')).toBeVisible();
	const hero = page.getByRole('region', {
		name: 'ЗвеноЛаб. Создаем автоматизации, продукты и инновации для вашего бизнеса'
	});
	await expect(hero.getByRole('link')).toHaveCount(1);
	await hero.getByRole('link', { name: 'Обсудить проект' }).click();
	await expect(page.locator('#brief')).toBeInViewport();
});
test('a service preselects the form and keeps attribution', async ({ page }) => {
	await page.goto('/?utm_source=telegram');
	const booking = page.locator('.service-item').nth(2);
	await booking.locator('summary').click();
	await booking.getByRole('link', { name: 'Обсудить такую задачу' }).click();
	await expect(page.getByRole('radio', { name: 'Telegram Mini App', exact: true })).toBeChecked();
	expect(new URL(page.url()).searchParams.get('utm_source')).toBe('telegram');
	await expect(page.locator('#brief')).toBeInViewport();
});
test('mobile navigation closes on Escape and the layout fits 360px', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 800 });
	await page.goto('/');
	await page.evaluate(() => document.fonts.ready);
	const hero = page.locator('.hero');
	const description = await hero.locator('.hero-description').boundingBox();
	const graphic = await hero.getByRole('figure').boundingBox();
	const cta = await hero.getByRole('link', { name: 'Обсудить проект' }).boundingBox();
	expect(description!.y + description!.height).toBeLessThan(graphic!.y);
	expect(graphic!.y + graphic!.height).toBeLessThan(cta!.y);
	const menu = page.getByRole('button', { name: 'Меню', exact: true });
	await menu.click();
	await expect(menu).toHaveAttribute('aria-expanded', 'true');
	await page.keyboard.press('Escape');
	await expect(menu).toHaveAttribute('aria-expanded', 'false');
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
	).toBeLessThanOrEqual(1);
});
test('static concepts show their scope and the sitemap contains only the landing', async ({
	page,
	request
}) => {
	await page.goto('/');
	await expect(page.locator('#cases')).toContainText('Концепты интерфейсов, не клиентские кейсы');
	await expect(page.locator('#cases img')).toHaveCount(2);
	await page.locator('.project-details summary').first().click();
	await expect(page.locator('.project-details').first()).toContainText('Наша роль');
	const xml = await (await request.get('/sitemap.xml')).text();
	expect(xml.match(/<loc>/g)).toHaveLength(1);
	expect(xml).toContain('<loc>http://localhost:4173/</loc>');
	expect((await request.get('/lead')).status()).toBe(404);
});

test('hero animation loops, pauses and respects reduced motion', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('/');
	const figure = page.getByRole('figure').first();
	const states = () =>
		figure.evaluate((el) => [
			...new Set(el.getAnimations({ subtree: true }).map((a) => a.playState))
		]);
	await expect.poll(states).toEqual(['running']);
	await figure.getByRole('button', { name: 'Приостановить анимацию' }).click();
	await expect.poll(states).toEqual(['paused']);
	const signal = await figure
		.locator('.packet')
		.first()
		.evaluate((el) => {
			const animation = el.getAnimations()[0]!;
			const duration = Number(animation.effect!.getTiming().duration);
			const offset = (time: number) => {
				animation.currentTime = time;
				return parseFloat(getComputedStyle(el).strokeDashoffset);
			};
			return { start: offset(0), later: offset(500), again: offset(duration), duration };
		});
	expect(signal.duration).toBeGreaterThan(5000);
	expect(signal.later).toBeLessThan(signal.start);
	expect(signal.again).toBeCloseTo(signal.start);
	await figure.getByRole('button', { name: 'Продолжить анимацию' }).click();
	await expect.poll(states).toEqual(['running']);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect.poll(states).toEqual([]);
	await expect(figure.getByRole('button')).toHaveCount(0);
});

test('hero fits three lines with the longest word and cursor', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('/');
	const heading = page.locator('#hero-title');
	await expect(heading.locator('.word')).toHaveClass(/complete/, { timeout: 10000 });
	await page.getByRole('button', { name: 'Приостановить анимацию' }).click();
	await page.evaluate(() => document.fonts.ready);
	for (const width of [320, 360, 840, 841, 957, 1440]) {
		await page.setViewportSize({ width, height: 844 });
		const layout = await heading.evaluate((el) => ({
			lines: Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)),
			overflow: el.scrollWidth - el.clientWidth
		}));
		expect(layout).toEqual({ lines: 3, overflow: 0 });
		expect(await heading.innerText()).toBe('ЗвеноЛаб.\nСоздаем автоматизации\nдля вашего бизнеса');
	}
});

test('hero rotates the middle word without shifting the CTA', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await page.goto('/');
	const heading = page.getByRole('heading', {
		level: 1,
		name: 'ЗвеноЛаб. Создаем автоматизации, продукты и инновации для вашего бизнеса'
	});
	const brand = heading.getByText('ЗвеноЛаб.', { exact: true });
	const verb = heading.getByText('Создаем', { exact: true });
	const word = heading.locator('.word');
	await expect(word).toHaveClass(/animate/);
	await page.evaluate(() => document.fonts.ready);
	const position = () => page.locator('.hero a').evaluate((el) => el.getBoundingClientRect().top);
	const top = await position();
	expect((await verb.boundingBox())!.y).toBeGreaterThan((await brand.boundingBox())!.y);
	await expect(word).toHaveText('автоматизации', { timeout: 11000 });
	await expect
		.poll(() => word.textContent(), { intervals: [60], timeout: 4500 })
		.toMatch(/^авто.{0,8}$/);
	await expect
		.poll(() => word.textContent(), { intervals: [100], timeout: 6500 })
		.toMatch(/^про.{0,3}$/);
	expect(await position()).toBe(top);
	await page.getByRole('button', { name: 'Приостановить анимацию' }).click();
	const stopped = await word.textContent();
	await expect(word).toHaveClass(/paused/);
	await page.getByRole('button', { name: 'Продолжить анимацию' }).click();
	await expect(word).not.toHaveText(stopped ?? '');
	await expect(word).toHaveText('продукты');
	expect(await position()).toBe(top);
	await expect(word).toHaveText('инновации', { timeout: 6500 });
	expect(await position()).toBe(top);
	await expect(word).toHaveText('автоматизации', { timeout: 6500 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(word).not.toHaveClass(/animate/);
	await expect(word).toHaveText('автоматизации');
});
