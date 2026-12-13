export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const BLUE = '#1123af';
const RED = '#c7263b';
const PAPER = '#fcfdf7';

const LOGO_WIDTH = 164;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 373) / 720);

const ARC_UNDERLINE = `data:image/svg+xml,${encodeURIComponent(
	`<svg viewBox="0 0 100 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 10A50 10 0 0 1 100 10A50 4 0 0 0 0 10Z" fill="${RED}"/></svg>`
)}`;

const DOT_PATTERN = `data:image/svg+xml,${encodeURIComponent(
	`<svg width="${OG_IMAGE_WIDTH}" height="${OG_IMAGE_HEIGHT}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="2.4" fill="${BLUE}" fill-opacity=".2"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>`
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
				padding: '36px',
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
							padding: '58px 50px',
							border: `6px solid ${BLUE}`,
							borderRadius: '16px',
							backgroundColor: PAPER,
							boxShadow: `16px 18px 0 ${RED}`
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
													marginBottom: '34px',
													color: RED,
													fontSize: '24px',
													fontWeight: 600,
													letterSpacing: '2.8px',
													lineHeight: 1.5,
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
													fontSize: '70px',
													lineHeight: 1.18,
													textWrap: 'balance'
												},
												children: title
											}
										},
										{
											type: 'div',
											props: {
												style: { display: 'flex' },
												children: {
													type: 'div',
													props: {
														style: {
															position: 'relative',
															display: 'flex',
															color: RED,
															fontSize: '70px',
															fontWeight: 600,
															lineHeight: 1.18
														},
														children: [
															{ type: 'div', props: { children: emphasis } },
															{
																type: 'img',
																props: {
																	src: ARC_UNDERLINE,
																	style: {
																		position: 'absolute',
																		left: 0,
																		bottom: '-20px',
																		width: '100%',
																		height: '20px'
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
				}
			]
		}
	};
}
