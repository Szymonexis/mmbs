import type { TranslationDictionary } from '$i18n';

export type MemberKey = keyof TranslationDictionary['home']['ourTeam']['members'];

export const HERO_WORD_INTERVAL_MS = 2400;
export const HERO_WORD_LONG_LENGTH = 12;

export const MEMBERS: {
	key: MemberKey;
	image: string;
	roleIcon: string;
	links: { name: string; icon: string; href: string }[];
}[] = [
	{
		key: 'maciej',
		image: '/people/maciej.webp',
		roleIcon: '/home/process-2.webp',
		links: [
			{
				name: 'LinkedIn',
				icon: '/links/linkedin.svg',
				href: 'https://www.linkedin.com/in/maciej-luci%C5%84ski-02872b216/'
			},
			{
				name: 'GitHub',
				icon: '/links/github.svg',
				href: 'https://github.com/Vyvr'
			}
		]
	},
	{
		key: 'maja',
		image: '/people/maja.webp',
		roleIcon: '/home/process-1.webp',
		links: [
			{
				name: 'LinkedIn',
				icon: '/links/linkedin.svg',
				href: 'https://www.linkedin.com/in/maja-irzykowska-owczarek-24679519a/'
			},
			{
				name: 'Instagram',
				icon: '/links/instagram.svg',
				href: 'https://www.instagram.com/mio_grafika'
			}
		]
	},
	{
		key: 'bartek',
		image: '/people/bartek.webp',
		roleIcon: '/home/process-0.webp',
		links: [
			{
				name: 'LinkedIn',
				icon: '/links/linkedin.svg',
				href: 'https://www.linkedin.com/in/bartosz-b%C5%82aszczyk-181135256/'
			}
		]
	},
	{
		key: 'szymon',
		image: '/people/szymon.webp',
		roleIcon: '/home/process-3.webp',
		links: [
			{
				name: 'LinkedIn',
				icon: '/links/linkedin.svg',
				href: 'https://www.linkedin.com/in/skg1998'
			},
			{
				name: 'GitHub',
				icon: '/links/github.svg',
				href: 'https://github.com/Szymonexis'
			},
			{
				name: 'Digibate',
				icon: '/links/digibate.svg',
				href: 'https://digibate.com/'
			}
		]
	}
];
