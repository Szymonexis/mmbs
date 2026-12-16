import type { TranslationDictionary } from './en-US';

const plural = (count: number, one: string, few: string, many: string) => {
	if (count === 1) {
		return one;
	}

	const lastDigit = count % 10;
	const lastTwoDigits = count % 100;

	return lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)
		? few
		: many;
};

export const plPL = {
	meta: {
		home: {
			title: 'Strona główna - MMBS Studio',
			description:
				'MMBS Studio projektuje, koduje i wdraża aplikacje, sklepy i strony internetowe - od pierwszego szkicu po działający produkt, który realizuje konkretne cele.',
			og: {
				kicker: 'Projektujemy · kodujemy · wdrażamy',
				title: 'Od pierwszego szkicu',
				emphasis: 'po działający produkt.'
			}
		},
		'404': {
			title: '404 - MMBS Studio',
			description: 'Ups... Wygląda na to, że zawędrowałeś bardzo, bardzo daleko'
		},
		faq: {
			title: 'FAQ - MMBS Studio',
			description:
				'Wszystko jasne? Za chwilę będzie. Konkretne odpowiedzi bez technicznego żargonu na pytania zadawane najczęściej przed rozpoczęciem współpracy z MMBS Studio.',
			og: {
				kicker: 'Pytania i odpowiedzi',
				title: 'Wszystko jasne?',
				emphasis: 'Za chwilę będzie.'
			}
		},
		portfolio: {
			title: 'Realizacje - MMBS Studio',
			description:
				'Wybrane realizacje MMBS Studio - aplikacje, strony, sklepy i produkty SaaS, w których potrzeby biznesowe zamieniamy w działające produkty.',
			og: {
				kicker: 'Wybrane realizacje',
				title: 'Nie robimy tylko stron.',
				emphasis: 'Budujemy rzeczy, które działają.'
			}
		},
		services: {
			title: 'Oferta - MMBS Studio',
			description:
				'Pomysł to początek - my dowozimy resztę. Strony i sklepy internetowe, SEO / SEM, identyfikacja wizualna, design i tworzenie aplikacji w MMBS Studio.',
			og: {
				kicker: 'Co możemy dla Ciebie zrobić',
				title: 'Pomysł to początek.',
				emphasis: 'My dowozimy resztę.'
			}
		}
	},
	header: {
		nav: {
			home: 'Strona główna',
			services: 'Oferta',
			portfolio: 'Realizacje',
			faq: 'FAQ',
			contactUs: 'Napisz do nas'
		},
		homeLink: 'MMBS Studio - strona główna',
		openMenu: 'Otwórz menu',
		closeMenu: 'Zamknij menu',
		changeLanguage: 'Zmień język'
	},
	'404': {
		kicker: 'Błąd 404',
		title: 'Ta strona nie istnieje',
		message: 'Ups... Wygląda na to, że zbłądziłeś bardzo, bardzo daleko',
		cta: 'Wróć na stronę główną'
	},
	footer: {
		mmbsBrandInfo: 'MMBS Studio jest marką',
		innovioName: 'Innovio Szymon Kaszuba-Gałka',
		nip: 'NIP: 7272867774',
		regon: 'REGON: 524884230',
		addressLine1: 'al. Adama Mickiewicza 4 m. 5',
		addressLine2: '90-050 Łódź, Polska'
	},
	contactForm: {
		kicker: 'Na dobry początek',
		title: 'Napisz do nas',
		lead: 'Opowiedz krótko o swoim pomyśle. Odezwiemy się z pytaniami i pierwszym kierunkiem działania.',
		responseTime: 'Odpowiadamy zwykle w ciągu 1-2 dni roboczych.',
		button: 'Wyślij wiadomość',
		success: 'Dziękujemy! Wiadomość jest już w drodze - wkrótce się odezwiemy.',
		submitError: 'Coś poszło nie tak. Spróbuj ponownie później.',
		form: {
			name: {
				label: 'Twoje imię',
				placeholder: 'Jak się do Ciebie zwracać?',
				errors: {
					required: 'Imię jest wymagane.'
				}
			},
			companyName: {
				label: 'Nazwa firmy',
				placeholder: 'Firma lub marka',
				errors: {
					required: 'Nazwa firmy jest wymagana.'
				}
			},
			email: {
				label: 'Email',
				placeholder: 'hello@firma.pl',
				errors: {
					required: 'Adres email jest wymagany.',
					invalid: 'Wprowadź poprawny adres email.'
				}
			},
			phone: {
				label: 'Telefon',
				placeholder: '+48 000 000 000',
				errors: {
					required: 'Numer telefonu jest wymagany.',
					invalid: "Numer telefonu może zawierać tylko cyfry, spacje, '+' i '-'."
				}
			},
			message: {
				label: 'Twój pomysł',
				placeholder: 'Co chcesz stworzyć?',
				errors: {
					required: 'Wiadomość jest wymagana.'
				}
			}
		}
	},
	home: {
		hero: {
			kicker: 'projektujemy · kodujemy · wdrażamy',
			top: 'Stworzymy',
			bottom: 'specjalnie dla Ciebie',
			carousel: [
				'aplikację',
				'sklep internetowy',
				'stronę internetową',
				'SEO / SEM',
				'logo',
				'design'
			],
			lead: 'Od pierwszego szkicu po działający produkt. Tworzymy cyfrowe rozwiązania, które mają charakter i realizują konkretne cele.',
			primaryCta: 'Umów bezpłatną konsultację',
			secondaryCta: 'Zobacz realizacje',
			proof: {
				products: ({ count }) =>
					plural(
						count,
						'zrealizowany\nprodukt',
						'zrealizowane\nprodukty',
						'zrealizowanych\nproduktów'
					),
				specialists: 'specjalistów\nw jednym zespole',
				partner: ({ count }) =>
					plural(
						count,
						'partner od pomysłu\ndo wdrożenia',
						'partnerzy od pomysłu\ndo wdrożenia',
						'partnerów od pomysłu\ndo wdrożenia'
					)
			},
			motion: {
				codeTag: 'idea',
				code: 'design + code',
				badge: 'Dobry\nkierunek',
				design: 'UX / UI',
				develop: 'CODE',
				launch: 'LAUNCH'
			}
		},
		ourProjects: {
			title: 'Nasze realizacje'
		},
		process: {
			title: 'Bezpłatna konsultacja',
			steps: [
				{
					title: 'Skontaktuj się z nami',
					description:
						'Napisz tutaj, na Facebooku lub zadzwoń - jak Ci wygodnie. Opisz swój pomysł! Razem rozważymy najlepsze rozwiązania dopasowane do Ciebie. Na tym etapie otrzymasz także wstępną wycenę i termin realizacji.'
				},
				{
					title: 'Projekt',
					description:
						'Nasz grafik zabłyśnie na tym etapie, przygotowując koncepcje i wizualizacje, które oddają charakter Twojej firmy i preferencje Twoich odbiorców.'
				},
				{
					title: 'Kodowanie',
					description:
						'Czas przenieść Twój pomysł do świata cyfrowego. Nasi mistrzowie kodu zadbają o to, by produkt był funkcjonalny i responsywny.'
				},
				{
					title: 'Gotowy produkt',
					description:
						'Teraz możesz cieszyć się gotowym produktem i liczyć na nasze dalsze wsparcie.'
				}
			]
		},
		ourTeam: {
			title: 'Nasz zespół',
			members: {
				maja: {
					name: 'Maja',
					position: 'Projektantka graficzna',
					roleMark: 'DESIGN',
					descriptionParts: [
						'Jestem absolwentką kierunku Grafika w Społecznej Akademii Nauk, z bogatym doświadczeniem w projektowaniu komunikacji wizualnej.',
						'W MMBS odpowiadam za kreację projektów, które łączą w sobie wysoką estetykę, intuicyjność i pełną zgodność z celami strategicznymi klienta. Moim priorytetem jest tworzenie spójnych i funkcjonalnych rozwiązań wizualnych, które skutecznie angażują odbiorców i wzmacniają tożsamość marki.'
					]
				},
				szymon: {
					name: 'Szymon',
					position: 'Programista',
					roleMark: 'DEV / OPS',
					descriptionParts: [
						'Programowanie to moja pasja. Tworzenie systemów, pisanie kodu sprawiają, że czuję się jak twórca własnego świata.',
						'W MMBS zajmuję się prowadzeniem projektów oraz dziedzinami takimi jak WebDev, DevOps, Cloud w połączeniu z technologiami takimi jak Go, Typescript, SQL/No-SQL. Moje wieloletnie i różnorodne doświadczenie sprawia, że jestem w stanie dobrać idealne technologie pod wymagania klientów, a jako absolwent Uniwersytetu Łódzkiego, nieustannie dążę do rozwoju swoich kompetencji.'
					]
				},
				maciej: {
					name: 'Maciej',
					position: 'Programista',
					roleMark: 'DEV',
					descriptionParts: [
						'Jestem fascynatem algorytmiki oraz pasjonuję się tworzeniem intuicyjnych interfejsów użytkownika i rozwiązań informatycznych dopasowanych do klienta.',
						'W MMBS tworzę oprogramowanie, które nie tylko spełnia wymagania techniczne, ale przede wszystkim odpowiada na realne potrzeby użytkowników i cele strategiczne organizacji. Moje doświadczenie zawodowe, poparte ukończonymi studiami informatycznymi na Wydziale matematyki i informatyki Uniwersytetu Łódzkiego, koncentruje się na projektowaniu i rozwijaniu systemów klasy ERP, CRM, CMS oraz aplikacji biznesowych, które zwiększają efektywność i niezawodność procesów w firmach.'
					]
				},
				bartek: {
					name: 'Bartek',
					position: 'Kierownik projektu i analityk biznesowy',
					roleMark: 'PM',
					descriptionParts: [
						'Rozmowy to mój żywioł. Lubię słuchać i zadawać pytania, które prowadzą do nowych pomysłów. Właśnie dzięki temu najlepiej rozumiem, co naprawdę jest ważne dla ludzi i projektów, nad którymi pracuję.',
						'W MMBS koncentruję się na rozwoju biznesu i koordynowaniu kontaktu z klientami, tak aby każda współpraca była partnerska i transparentna. Poza światem stricte technologicznym działam w obszarach fundraisingu, HR i zarządzania w różnych organizacjach, które skupiają się na ludziach. Mam również doświadczenie w koordynowaniu i organizowaniu konferencji naukowych. Jestem studentem na Politechnice Łódzkiej na kierunku Aktuariat i Analiza Finansowa oraz Zarządzanie.'
					]
				}
			}
		},
		cta: {
			title: 'Masz jeszcze pytania?',
			lead: 'Opowiedz nam, co planujesz. Pomożemy Ci wybrać właściwy kierunek.',
			button: 'Porozmawiajmy'
		}
	},
	services: {
		intro: {
			kicker: 'Co możemy dla Ciebie zrobić',
			title: 'Pomysł to początek.',
			emphasis: 'My dowozimy resztę.',
			lead: 'Projektujemy, kodujemy i wdrażamy cyfrowe produkty, które są wygodne w użyciu, dobrze wyglądają i wspierają rozwój biznesu.',
			areas: 'obszarów\nwsparcia',
			notes: {
				web: 'WEB',
				app: 'APP',
				brand: 'BRAND'
			}
		},
		hint: 'dotknij, żeby poznać szczegóły',
		cardSignature: 'MMBS / OFERTA',
		toggleDetails: ({ title }) => `${title} - pokaż szczegóły`,
		cards: [
			{
				title: 'Strony internetowe',
				description:
					'Tworzymy nowoczesne, responsywne strony internetowe dopasowane do Twoich potrzeb - estetyczne, intuicyjne i funkcjonalne, by klienci chętnie wracali.'
			},
			{
				title: 'Sklepy internetowe',
				description:
					'Projektujemy wygodne, funkcjonalne sklepy online wspierające sprzedaż i rozwój biznesu. Intuicyjny interfejs, bezpieczeństwo i responsywność to standard.'
			},
			{
				title: 'SEO / SEM',
				description:
					'Zadbamy o widoczność Twojej marki w internecie. Dzięki skutecznemu SEO i kampaniom SEM przyciągniesz więcej klientów i zwiększysz sprzedaż - dokładnie tam, gdzie szukają Twojej oferty.'
			},
			{
				title: 'Logo i identyfikacja wizualna',
				description:
					'Tworzymy spójne i zapadające w pamięć identyfikacje wizualne, które oddają charakter Twojej marki. Od logotypu po kolory i typografię - wszystko dopracowane z myślą o Twoich odbiorcach.'
			},
			{
				title: 'Design',
				description:
					'Projektujemy estetyczne i funkcjonalne interfejsy, które przyciągają uwagę i ułatwiają korzystanie z produktu. Stawiamy na przejrzystość, detale i doświadczenie użytkownika.'
			},
			{
				title: 'Tworzenie aplikacji',
				description:
					'Projektujemy i rozwijamy nowoczesne aplikacje mobilne i webowe - intuicyjne, wydajne i dopasowane do Twoich celów biznesowych. Od pomysłu po wdrożenie.'
			}
		],
		howItWorks: {
			kicker: 'Nasz proces',
			title: 'Jak to działa?',
			lead: 'Bez czarnych skrzynek i zbędnych niespodzianek. Wiesz, na jakim etapie jesteśmy i co wydarzy się dalej.',
			steps: [
				{
					title: 'Kontakt',
					description: 'Napisz do nas, opowiedz o swoim pomyśle i potrzebach.'
				},
				{
					title: 'Brief',
					description: 'Wspólnie zbieramy wszystkie potrzebne informacje do realizacji projektu.'
				},
				{
					title: 'Analiza',
					description: 'Badamy rynek, Twoją branżę i grupę docelową.'
				},
				{
					title: 'Koncepcja',
					description: 'Tworzymy wstępny pomysł na wygląd i funkcjonalność.'
				},
				{
					title: 'Projekt graficzny',
					description: 'Przygotowujemy przemyślany i estetyczny projekt.'
				},
				{
					title: 'Prototyp',
					description: 'Tworzymy klikalny podgląd, który możesz przetestować.'
				},
				{
					title: 'Kodowanie',
					description: 'Wdrażamy stronę lub aplikację zgodnie z projektem.'
				},
				{
					title: 'Testy i poprawki',
					description: 'Sprawdzamy działanie i wprowadzamy ewentualne poprawki.'
				},
				{
					title: 'Wdrożenie',
					description: 'Publikujemy gotowy produkt i wspieramy Cię po wdrożeniu.'
				}
			]
		}
	},
	portfolio: {
		hero: {
			kicker: 'Wybrane realizacje',
			title: 'Nie robimy tylko stron.',
			emphasis: 'Budujemy rzeczy, które działają.',
			rotator: {
				before: 'Projektujemy',
				words: ['aplikacje', 'strony', 'sklepy', 'marki', 'produkty SaaS'],
				after: ', które mają konkretny cel.'
			},
			lead: 'Od pierwszego szkicu po wdrożenie i dalszy rozwój. Zobacz, jak zamieniamy potrzeby biznesowe w działające produkty.',
			cta: 'Zobacz case studies'
		},
		showcase: {
			hyzo: 'SaaS / AI',
			oddamButelki: 'Aplikacja mobilna',
			ngxMetaPixel: 'Open source',
			count: ({ count }) => `${plural(count, 'projekt', 'projekty', 'projektów')}\ni ciągle rośnie`
		},
		openProject: 'Poznaj projekt',
		closeProject: 'Zwiń opis',
		visitProject: 'Zobacz projekt online',
		openWebsite: ({ title }) => `Otwórz stronę projektu ${title}`,
		relatedAssets: 'Powiązane zasoby',
		dates: {
			range: ({ from, to }) => `${from} – ${to}`,
			now: 'obecnie'
		},
		label: {
			client: 'Projekt dla klienta',
			inHouse: 'Projekt wewnętrzny',
			openSource: 'Open source',
			partner: 'Partner'
		},
		pagination: {
			label: 'Paginacja realizacji',
			previous: 'Poprzednia strona',
			next: 'Następna strona',
			page: ({ page }) => `Strona ${page}`,
			of: 'z',
			projects: ({ count }) => plural(count, 'realizacja', 'realizacje', 'realizacji')
		},
		cta: {
			kicker: 'Twój projekt może być następny',
			title: 'Masz pomysł? Nadajmy mu formę.',
			button: 'Porozmawiajmy'
		},
		projects: {
			oddamButelki: {
				title: 'Oddam butelki',
				tags: ['Aplikacja mobilna', 'Backend', 'Panel admina'],
				shortDescription:
					'Aplikacja mobilna na Androida i iOS, która łączy osoby chcące oddać butelki kaucyjne ze zbieraczami, wraz z backendem i panelem administratora dla właściciela platformy.',
				description: [
					'Oddam butelki to platforma, która łączy dwie grupy użytkowników: oddających, czyli osoby chcące oddać butelki i puszki kaucyjne, oraz zbieraczy, którzy je odbierają. Oddający wystawia ogłoszenie z liczbą opakowań, adresem i preferowanym terminem odbioru, a zbieracz znajduje je na mapie lub liście, rezerwuje i potwierdza odbiór. Projekt realizujemy dla klienta kompleksowo: od specyfikacji funkcjonalnej, przez aplikację mobilną i API, po panel administratora.',
					'Aplikacja prowadzi obie strony przez cały proces. Przed rezerwacją zbieracz widzi jedynie przybliżoną lokalizację ogłoszenia, a pełny adres poznaje dopiero po jej dokonaniu; strony kontaktują się wyłącznie przez wbudowany czat, bez ujawniania numeru telefonu czy adresu e-mail. Rezerwacje mają ograniczony czas ważności, powiadomienia push informują o nowych ogłoszeniach w okolicy i zmianach statusu, a odbiór można umówić także w trybie bezkontaktowym. Konto zakłada się adresem e-mail albo przez Google, Facebooka lub Apple.',
					'Właściciel platformy nadzoruje całość w panelu administratora: zarządza użytkownikami, ogłoszeniami i odbiorami, rozpatruje zgłoszenia nadużyć oraz eksportuje dane. Aplikacja mobilna powstała w Expo i React Native, API w NestJS z bazą PostgreSQL, a panel w React z Tailwind CSS - wszystkie części korzystają ze wspólnego systemu projektowego i klientów API generowanych ze specyfikacji OpenAPI. Projekt jest w trakcie aktywnego rozwoju i przygotowań do premiery.'
				]
			},
			creativink: {
				title: 'CreativInk',
				tags: ['Aplikacja webowa', 'AI', 'Społeczność'],
				shortDescription:
					'Aplikacja webowa, która zamienia nagrania sesji RPG w komiksy - od transkrypcji i przypisania wypowiedzi, przez sceny i scenariusz, po narysowane plansze z dymkami, gotowe do udostępnienia.',
				description: [
					'CreativInk to bezpłatny projekt społecznościowy dla graczy i mistrzów gry, którzy zawsze chcieli zobaczyć swoją kampanię w komiksie. Rozwijamy go wspólnie z założycielem projektu. Drużyna wgrywa nagranie sesji (osobne ścieżki dla każdego gracza albo jedno nagranie całego stołu), transkrypcję lub spisaną relację, a aplikacja prowadzi ją aż do gotowego zeszytu komiksu. Naczelna zasada projektu brzmi: żmudną pracę wykonuje aplikacja, a wizja twórcza pozostaje w rękach graczy.',
					'Nagranie jest transkrybowane z podziałem na mówców, a drużyna potwierdza, kto co powiedział. Na podstawie transkrypcji aplikacja proponuje wpisy do Biblii Świata - postacie, miejsca, przedmioty i wiedzę o kampanii wraz ze zmianami wyglądu z sesji na sesję - a obrazy referencyjne pozwalają zachować spójny wygląd bohaterów w kolejnych zeszytach. Następnie drużyna dzieli sesję na sceny, pisze scenariusz i planuje kadry, korzystając z opcjonalnych podpowiedzi AI, które nigdy nie nadpisują jej pracy. Aplikacja składa plansze, rysuje kadry w wybranym stylu graficznym i dodaje dymki oraz podpisy, które można dowolnie przesuwać. Ukończony zeszyt można przeczytać w przeglądarce, pobrać jako PDF lub CBZ albo udostępnić publicznym linkiem.',
					'Aplikacja powstała w SvelteKit i Svelte 5 z Tailwind CSS, korzysta z bazy PostgreSQL (przez Drizzle ORM) i biblioteki better-auth oraz działa na platformie Vercel, gdzie długotrwałe operacje, takie jak transkrypcja i generowanie obrazów, wykonywane są jako zadania w tle. Do każdej kampanii podłącza się własny klucz OpenRouter i własne miejsce na pliki, dzięki czemu platforma nie pobiera od użytkowników żadnych opłat - przed każdym płatnym krokiem widać szacunkowy koszt, a limity wydatków blokują uruchomienia, które przekroczyłyby budżet. Interfejs jest dostępny po angielsku i po polsku. Pierwszy zeszyt został już opublikowany, a społeczność spotyka się na Discordzie, gdzie drużyny dzielą się planszami i proszą o założenie konta. Prace nad aplikacją trwają.'
				]
			},
			rkwk: {
				title: 'Wewnętrzny system ERP dla RK Wasserkraft GmbH',
				tags: ['ERP', 'System wewnętrzny', 'Wielojęzyczność'],
				shortDescription:
					'Dedykowany system ERP dla berlińskiej firmy inżynieryjnej RK Wasserkraft GmbH, obejmujący zarządzanie pracownikami, śledzenie narzędzi i odzieży roboczej, koordynację projektów oraz zakwaterowanie pracowników.',
				description: [
					'RK Wasserkraft GmbH to berlińska firma specjalizująca się w instalacjach technicznych na dużą skalę - od systemów sanitarnych i wentylacyjnych po instalacje elektryczne dla dużych obiektów przemysłowych i komercyjnych. W portfelu klientów firmy znajdują się takie marki jak Würth, Bayer i Zeiss, a projekty realizowane są w wielu lokalizacjach na terenie Niemiec. W miarę rozwoju firmy zarządzanie złożonością operacyjną mobilnej, wieloprojektowej kadry pracowniczej wymagało dedykowanego narzędzia wewnętrznego zamiast gotowego rozwiązania z półki.',
					'Platforma centralizuje wszystkie kluczowe procesy HR i operacyjne: ewidencję pracowników wraz z historią zatrudnienia, dokumentami, wydanymi narzędziami i odzieżą roboczą; zarządzanie zakwaterowaniem dla pracowników oddelegowanych do projektów poza miejscem zamieszkania; a także pełny moduł projektów budowlanych łączący pracowników z lokalizacjami klientów i szczegółowymi harmonogramami. System harmonogramów obsługuje konfigurowalne statusy wpisów - rozróżniając czas płatny od bezpłatnego oraz rozliczenie godzinowe od ryczałtowego - zapewniając zarządzaniu pełną widoczność sposobu wykorzystania czasu w każdym aktywnym projekcie i dla każdego pracownika.',
					'Zbudowany na Next.js 16 z React Server Components, Prisma 7 i PostgreSQL, system został zaprojektowany z myślą o długoterminowej niezawodności i utrzymywalności. Interfejs obsługuje języki angielski, polski i niemiecki, aby sprostać potrzebom wielojęzycznego zespołu. Projekt jest aktualnie w trakcie aktywnego rozwoju - kolejne moduły i funkcje raportowania są planowane wraz z rozwojem systemu.'
				]
			},
			viviena: {
				title: 'Viviena',
				tags: ['Strona WWW', 'CMS', 'SEO'],
				shortDescription:
					'Strona wizytówka stowarzyszenia zajmującego się szeroko pojętą edukacją finansową dla młodych.',
				description: [
					'Strona internetowa została stworzona dla Stowarzyszenia Viviena - organizacji zajmującej się praktyczną edukacją finansową skierowaną do uczniów szkół średnich i studentów. Platforma prezentuje misję stowarzyszenia, kluczowe obszary edukacyjne oraz flagowe wydarzenie - Finance Academy, które skupia młodych ludzi i ekspertów z takich instytucji jak PwC czy PKO Bank Polski. Celem projektu było stworzenie nowoczesnej, przejrzystej i informacyjnej wizytówki cyfrowej, która odzwierciedla wartości organizacji i skutecznie dociera do jej grupy docelowej.',
					'Kluczowym elementem projektu jest panel administracyjny dostępny wyłącznie dla wyznaczonych użytkowników - niedostępny publicznie. Panel ten umożliwia zespołowi stowarzyszenia samodzielne zarządzanie i aktualizowanie treści strony - w tym informacji o wydarzeniach, artykułów i innych materiałów - bez konieczności angażowania deweloperów. Taka niezależność redakcyjna sprawia, że strona pozostaje aktualna i na bieżąco odzwierciedla działalność organizacji.',
					'Duży nacisk położono na wydajność i optymalizację pod kątem wyszukiwarek, aby strona była zarówno szybka, jak i łatwa do znalezienia w sieci. Architektura systemu została dobrana tak, aby minimalizować koszty operacyjne przy jednoczesnym zapewnieniu niezawodnego i przyjemnego doświadczenia użytkownika na wszystkich urządzeniach - od komputerów stacjonarnych po smartfony.'
				]
			},
			atexprint: {
				title: 'ATEX Print',
				tags: ['Strona WWW', 'UX/UI', 'Lead generation'],
				shortDescription:
					'Strona stworzona na cel promocji firmy prowadzącej usługi druku sublimacyjnego oraz innych usług z dziedziny tekstyliów',
				description: [
					'ATEX Print to polska firma z ponad dziesięcioletnim doświadczeniem w branży druku na tekstyliach, działająca w Tuszynie. Strona internetowa została stworzona jako główna wizytówka cyfrowa firmy, prezentująca pełną ofertę usług - w tym druk sublimacyjny, DTF (Direct to Film) oraz sitodruk - potencjalnym klientom z sektora modowego, eventowego i korporacyjnego.',
					'Serwis dostarcza przejrzystych, ustrukturyzowanych informacji o każdej z technologii druku, opisując ich zalety i optymalne zastosowania. Odwiedzający mogą łatwo poprosić o wycenę lub skontaktować się z zespołem bezpośrednio przez stronę, obniżając próg wejścia dla nowych zapytań klientów i wspierając proces sprzedażowy.',
					'Wydajność, przejrzystość i wysoka jakość wizualna były kluczowymi priorytetami przy projektowaniu i tworzeniu strony, odzwierciedlając własne wartości ATEX - jakość i profesjonalizm. Efektem jest szybka, responsywna i dobrze zoptymalizowana platforma, która skutecznie komunikuje kompetencje firmy i robi mocne pierwsze wrażenie na potencjalnych klientach.'
				]
			},
			hyzo: {
				title: 'Hyzo',
				tags: ['SaaS', 'AI', 'Partnerstwo'],
				shortDescription:
					'Aplikacja SaaS do zarządzania projektami dla freelancerów i małych zespołów, w której AI zamienia maile od klientów, dokumenty i briefy w gotowe zadania.',
				description: [
					'Hyzo to przestrzeń pracy dla freelancerów, założycieli firm i małych zespołów, którzy prowadzą kilku klientów jednocześnie. Produkt powstał z myślą o konkretnym problemie: ustalenia z klientami są rozproszone po mailach, dokumentach i notatkach, a wyłuskanie z nich listy rzeczy do zrobienia zajmuje czas. Jako partner współtworzymy Hyzo od pierwszych prac nad aplikacją i odpowiadamy za jej rozwój.',
					'Użytkownik wskazuje maila z Gmaila albo wgrywa dokument lub brief, a Hyzo proponuje na tej podstawie zadania z terminami i priorytetami. Nic nie trafia na listę automatycznie - każdą propozycję można zatwierdzić, poprawić albo pominąć, a gotowe zadanie zachowuje link do źródła, z którego powstało. Całość spinają projekty prowadzone osobno dla każdego klienta, widoki tablicy, siatki, tabeli i osi czasu, zespoły z rolami oraz widok „Mój dzień”, który zbiera najważniejsze zadania ze wszystkich projektów.',
					'Aplikacja jest zbudowana na Next.js 16 i React 19, z Prisma i PostgreSQL po stronie danych oraz magazynem plików zgodnym z S3, i działa na platformie Vercel. Powiadomienia docierają do użytkownika na żywo, a interfejs jest dostępny po polsku i angielsku. Hyzo jest obecnie przed publiczną premierą - na stronie trwają zapisy do bety.'
				]
			},
			bezstresowo: {
				title: 'Bezstresowo',
				tags: ['E-commerce', 'Rezerwacje', 'SvelteKit'],
				shortDescription:
					'Strona internetowa dla psychoterapeutki Olesyi Haiduk. Serwis obejmuje moduł sprzedażowy, system rejestracji na terapię oraz funkcjonalność publikowania artykułów blogowych.',
				description: [
					'Strona internetowa została zbudowana w oparciu o framework SvelteKit, co pozwoliło na stworzenie nowoczesnej, wydajnej i dobrze zoptymalizowanej aplikacji webowej. Do hostingu wykorzystano platformę Vercel, której bezpłatny plan oferuje bardzo korzystne warunki przy zachowaniu wysokiej stabilności i szybkości działania. Wybór tej architektury był podyktowany przede wszystkim optymalizacją kosztów utrzymania - jednym z kluczowych założeń projektu było zapewnienie możliwie najniższych kosztów operacyjnych przy jednoczesnym zachowaniu wysokiej jakości i niezawodności.',
					'System płatności został zintegrowany z usługą Stripe, która zapewnia szybki, bezpieczny i bezproblemowy dostęp do wielu bramek płatniczych. Platforma umożliwia sprawne zarządzanie produktami, obsługę transakcji oraz skalowanie systemu wraz z rozwojem projektu. Wybór Stripe gwarantuje wysoki poziom bezpieczeństwa, zgodność z obowiązującymi standardami branżowymi oraz wygodę zarówno dla administratora, jak i użytkowników końcowych.',
					'Warstwa przechowywania danych została rozdzielona zgodnie z najlepszymi praktykami architektonicznymi. Pliki multimedialne wykorzystywane w artykułach blogowych przechowywane są w AWS S3, co zapewnia wysoką dostępność, skalowalność oraz niezawodność infrastruktury. Natomiast treści artykułów przechowywane są w bazie danych MongoDB, która dzięki swojej elastyczności doskonale sprawdza się w zarządzaniu dynamiczną i rozbudowaną strukturą treści. Takie połączenie technologii pozwala zachować równowagę między wydajnością, skalowalnością a kosztami utrzymania systemu.'
				]
			},
			powerivanchukova: {
				title: 'Power Ivanchukova',
				tags: ['Automatyzacje', 'Stripe', 'Wielojęzyczność'],
				shortDescription:
					'Strona dla Yevhenii Ivanchukovej, trenerki fitness, z lekkimi funkcjami sklepu i automatyzacjami',
				mediaList: {
					story: 'Story ze strony Power Ivanchukova na Instagramie polecające MMBS Studio'
				},
				description: [
					'Zbudowana w oparciu o Svelte + Skeleton UI, platforma zapewnia szybkie, lekkie i wysoce responsywne doświadczenie z nowoczesnym designem. Położyliśmy duży nacisk na wydajność i dostępność - każdy plik multimedialny ładowany jest dynamicznie z placeholderami Skeleton, co gwarantuje płynne interakcje nawet przy wolniejszych łączach. Strona spełnia również standardy WCAG, dzięki czemu jest inkluzywna i przyjazna użytkownikom na różnych urządzeniach i dla różnych grup odbiorców.',
					'Zintegrowana ze Stripe jako bezpieczną i elastyczną bramką płatności, aplikacja automatyzuje kluczowe procesy dla klienta. Generuje faktury dla każdej transakcji, zarządza automatycznymi wypłatami, obsługuje podatki i przechowuje pełną historię zakupów użytkowników końcowych. Dzięki temu właścicielka biznesu może w pełni skupić się na treściach i aktualizacjach produktów, nie martwiąc się o stronę finansową czy administracyjną.',
					'Aby dodatkowo poprawić użyteczność, aplikacja automatycznie wykrywa lokalizację użytkownika i dostosowuje język interfejsu, obsługując angielski, polski i ukraiński. Funkcja ta sprawia, że strona jest dostępna dla szerszej, wielojęzycznej grupy odbiorców, a jednocześnie zapewnia spersonalizowane doświadczenie.',
					'Rozwiązanie zostało wdrożone na Netlify, co zapewnia darmowy hosting i minimalne koszty operacyjne, podczas gdy Google Cloud obsługuje integracje backendowe. Razem ten stack gwarantuje skalowalność, niezawodność i płynne dostarczanie zasobów. Już od pierwszego dnia po uruchomieniu platforma spotkała się z pozytywnym odbiorem klientki, potwierdzając zarówno jej efektywność techniczną, jak i wartość biznesową.'
				]
			},
			ngxMetaPixel: {
				title: 'ngx-meta-pixel',
				tags: ['Angular', 'TypeScript', 'Open source'],
				shortDescription:
					'Pakiet Angular stworzony, aby uprościć integrację Meta Pixel w projektach',
				description: [
					'Ten pakiet integracyjny Meta Pixel upraszcza osadzanie Meta Pixel w aplikacjach Angular, obsługując wersje od 16 do 20. Wystarczy dodać kilka znaczników do kodu HTML Meta Pixel dostarczonego przez Meta i to właściwie wszystko.',
					'Pakiet zapewnia implementację wszystkich istniejących zdarzeń Meta Pixel, umożliwia dystrybucję zdarzeń specyficznych dla aplikacji, a także oferuje możliwość wdrożenia zgodności z RODO poprzez opcjonalny, szybki i uproszczony proces.'
				]
			},
			zuzannaLucinska: {
				title: 'Zuzanna Lucińska',
				tags: ['Strona WWW', 'Wizerunek', 'Responsywność'],
				shortDescription:
					'Strona internetowa Zuzanny Lucińskiej, notariusza, pełniąca rolę strony-wizytówki',
				description: []
			}
		}
	},
	faq: {
		hero: {
			kicker: 'Pytania i odpowiedzi',
			title: 'Wszystko jasne?',
			emphasis: 'Za chwilę będzie.',
			lead: 'Konkretnie i bez technicznego żargonu. Zebraliśmy odpowiedzi na pytania, które najczęściej pojawiają się przed rozpoczęciem współpracy.'
		},
		why: {
			kicker: 'Dlaczego',
			title: 'MMBS?',
			lead: 'bo dobry produkt\nto coś więcej niż kod',
			points: [
				{ title: 'Kreatywnie', description: 'bez gotowców' },
				{ title: 'Po ludzku', description: 'jasno i partnersko' },
				{ title: 'Dobry kod', description: 'solidne podstawy' },
				{ title: 'Z uważnością', description: 'na Twój biznes' }
			]
		},
		title: 'Najczęstsze pytania',
		counter: ({ count }) => `FAQ / ${count}`,
		lead: 'Nie widzisz odpowiedzi, której szukasz? Napisz do nas - chętnie porozmawiamy o Twoim pomyśle.',
		contact: {
			kicker: 'Masz inne pytanie?',
			title: 'Zapytaj. To nic nie kosztuje.',
			button: 'Napisz do nas'
		},
		items: [
			{
				question: 'Ile kosztuje stworzenie strony lub aplikacji?',
				answer:
					'Koszt zależy od zakresu projektu - jego funkcji, złożoności i potrzeb graficznych. Po krótkiej rozmowie przygotujemy <b>darmową, indywidualną wycenę.</b>'
			},
			{
				question: 'Ile trwa realizacja projektu?',
				answer:
					'Prosty projekt zajmuje około <b>2-3 tygodni</b>; bardziej złożone wdrożenia od <b>4 tygodni wzwyż</b>. Dokładny termin ustalamy <b>indywidualnie.</b>'
			},
			{
				question: 'Czy po realizacji mogę samodzielnie edytować treści na stronie?',
				answer:
					'<b>Tak!</b> Tworzymy strony w systemach umożliwiających łatwą edycję bez znajomości kodowania. Zapewniamy również krótkie szkolenie lub instrukcję.'
			},
			{
				question: 'Czy pomagacie w konfiguracji domeny i hostingu?',
				answer:
					'<b>Tak</b> - pomagamy na każdym etapie, w tym w wyborze i konfiguracji domeny, hostingu oraz firmowego adresu e-mail.'
			},
			{
				question: 'Czy oferujecie wsparcie po zakończeniu projektu?',
				answer:
					'<b>Tak.</b> Po wdrożeniu jesteśmy dostępni do aktualizacji, poprawek lub dalszego rozwoju - zawsze możesz na nas liczyć.'
			},
			{
				question: 'Czy mogę zlecić sam projekt graficzny bez kodowania?',
				answer:
					'<b>Tak</b>, oferujemy także samodzielne projekty graficzne - np. do przekazania Twojemu zespołowi developerskiemu.'
			},
			{
				question: 'Czy tworzycie sklepy internetowe i aplikacje mobilne?',
				answer:
					'<b>Tak.</b> Tworzymy sklepy internetowe, aplikacje webowe i mobilne - dopasowane do Twojej branży i klientów.'
			},
			{
				question: 'Czy pomagacie z SEO i marketingiem?',
				answer:
					'<b>Tak.</b> Wspieramy w optymalizacji SEO i podstawowych działaniach SEM, a także w zakresie identyfikacji wizualnej.'
			}
		]
	},
	cgol: {
		board: 'Plansza Gry w życie Conwaya',
		stats: ({ fps, tps, ticks }) => `${fps} fps | ${tps} tps | kroki: ${ticks}`,
		play: 'Start',
		pause: 'Pauza',
		interval: 'Interwał',
		intervalUnit: 'ms',
		showPatterns: 'Pokaż wzorce',
		hidePatterns: 'Ukryj wzorce',
		clear: 'Wyczyść',
		exit: 'Wyjdź (Esc)',
		patterns: {
			glider: 'Szybowiec',
			lwss: 'Statek',
			pulsar: 'Pulsar',
			pentadecathlon: 'Pentadekathlon',
			gosperGliderGun: 'Działo Gospera',
			rPentomino: 'R-pentomino',
			acorn: 'Żołądź',
			diehard: 'Diehard'
		}
	}
} as const satisfies TranslationDictionary;
