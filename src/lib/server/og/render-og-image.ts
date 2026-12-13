import { read } from '$app/server';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

import { SITE_ORIGIN } from '$shared/seo';

import logoUrl from './assets/mmbs-logo.png';
import rethinkSans600Url from './assets/rethink-sans-600.ttf';
import unbounded400Url from './assets/unbounded-400.ttf';
import {
	OG_IMAGE_HEIGHT,
	OG_IMAGE_WIDTH,
	ogImageElement,
	type OgImageCopy
} from './og-image-element';

const assets = Promise.all([
	read(logoUrl).arrayBuffer(),
	read(unbounded400Url).arrayBuffer(),
	read(rethinkSans600Url).arrayBuffer()
]);

export async function renderOgImage(copy: OgImageCopy): Promise<Uint8Array<ArrayBuffer>> {
	const [logo, unbounded400, rethinkSans600] = await assets;
	const logoSrc = `data:image/png;base64,${Buffer.from(logo).toString('base64')}`;
	const domain = new URL(SITE_ORIGIN).host;

	const svg = await satori(ogImageElement(logoSrc, domain, copy), {
		width: OG_IMAGE_WIDTH,
		height: OG_IMAGE_HEIGHT,
		fonts: [
			{ name: 'Unbounded', data: unbounded400, weight: 400, style: 'normal' },
			{ name: 'Rethink Sans', data: rethinkSans600, weight: 600, style: 'normal' }
		]
	});

	return new Uint8Array(
		new Resvg(svg, { fitTo: { mode: 'width', value: OG_IMAGE_WIDTH } }).render().asPng()
	);
}
