export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const BLUE = '#1123af';
const RED = '#c7263b';
const PAPER = '#fcfdf7';

const LOGO_WIDTH = 150;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 373) / 720);

const SCRIBBLE_UNDERLINE = `data:image/svg+xml,${encodeURIComponent(
	`<svg width="420" height="13" viewBox="0 0 420 13" xmlns="http://www.w3.org/2000/svg"><path d="M3 7.5C48 3.7 83 8.8 128 6.4C176 3.9 212 8.5 260 5.8C307 3.2 352 7.8 417 4.7" fill="none" stroke="${RED}" stroke-width="3.1" stroke-linecap="round"/><path d="M18 10.5C86 8.3 142 11.2 204 8.7C268 6.2 324 10.1 393 7.5" fill="none" stroke="${RED}" stroke-width="1.35" stroke-linecap="round" opacity=".65"/></svg>`
)}`;

const DOT_PATTERN = `data:image/svg+xml,${encodeURIComponent(
	`<svg width="${OG_IMAGE_WIDTH}" height="${OG_IMAGE_HEIGHT}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.8" fill="${BLUE}" fill-opacity=".16"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>`
)}`;

const LOOP_DOODLE = `data:image/svg+xml,${encodeURIComponent(
	`<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M16 48c-9-19 3-38 21-37 22 1 35 25 23 43-9 14-31 17-43 4-9-10-5-27 8-32 14-6 28 6 24 20" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/></svg>`
)}`;

export type OgImageCopy = {
	kicker: string;
	title: string;
	emphasis: string;
};

export function ogImageElement(
	logoSrc: string,
	domain: string,
	{ kicker, title, emphasis }: OgImageCopy
) {
	return {
		type: 'div',
		props: {
			style: {
				display: 'flex',
				width: '100%',
				height: '100%',
				padding: '44px 70px 64px 52px',
				backgroundColor: PAPER,
				fontFamily: 'Rethink Sans'
			},
			children: [
				{
					type: 'img',
					props: {
						src: DOT_PATTERN,
						width: OG_IMAGE_WIDTH,
						height: OG_IMAGE_HEIGHT,
						style: { position: 'absolute', top: 0, left: 0 }
					}
				},
				{
					type: 'div',
					props: {
						style: {
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'space-between',
							flexGrow: 1,
							padding: '40px 56px 52px',
							border: `3px solid ${BLUE}`,
							borderRadius: '14px',
							backgroundColor: PAPER,
							boxShadow: `14px 16px 0 ${RED}`
						},
						children: [
							{
								type: 'div',
								props: {
									style: {
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'space-between'
									},
									children: [
										{
											type: 'img',
											props: { src: logoSrc, width: LOGO_WIDTH, height: LOGO_HEIGHT }
										},
										{
											type: 'div',
											props: {
												style: { color: BLUE, fontSize: '24px', fontWeight: 600 },
												children: domain
											}
										}
									]
								}
							},
							{
								type: 'div',
								props: {
									style: { display: 'flex', flexDirection: 'column' },
									children: [
										{
											type: 'div',
											props: {
												style: {
													marginBottom: '22px',
													color: RED,
													fontSize: '22px',
													fontWeight: 600,
													letterSpacing: '3px',
													textTransform: 'uppercase'
												},
												children: kicker
											}
										},
										{
											type: 'div',
											props: {
												style: {
													color: BLUE,
													fontFamily: 'Unbounded',
													fontSize: '54px',
													lineHeight: 1.2
												},
												children: title
											}
										},
										{
											type: 'div',
											props: {
												style: { display: 'flex', marginTop: '4px' },
												children: {
													type: 'div',
													props: {
														style: {
															position: 'relative',
															display: 'flex',
															paddingBottom: '16px',
															color: RED,
															fontSize: '58px',
															fontWeight: 600,
															lineHeight: 1.15
														},
														children: [
															{ type: 'div', props: { children: emphasis } },
															{
																type: 'img',
																props: {
																	src: SCRIBBLE_UNDERLINE,
																	style: {
																		position: 'absolute',
																		left: 0,
																		bottom: 0,
																		width: '100%',
																		height: '16px'
																	}
																}
															}
														]
													}
												}
											}
										}
									]
								}
							}
						]
					}
				},
				{
					type: 'img',
					props: {
						src: LOOP_DOODLE,
						width: 92,
						height: 92,
						style: { position: 'absolute', top: '20px', right: '26px' }
					}
				}
			]
		}
	};
}
