import type { Translation } from '@/types/server/api.types'

import img5Hero from '@/assets/images/hero/ATM_9764.jpg'
import img6Hero from '@/assets/images/hero/SUT_8193.jpg'

import is1Cover from '@/assets/images/interim-session/is-1.webp'
import is3Cover from '@/assets/images/interim-session/is-3.webp'
import is4Cover from '@/assets/images/interim-session/is-4.webp'
import is5Cover from '@/assets/images/interim-session/is-5.webp'
import is6Cover from '@/assets/images/interim-session/is-6.webp'

import is5_1 from '@/assets/images/interim-session/is-5-1.webp'
import is5_2 from '@/assets/images/interim-session/is-5-2.webp'
import is5_3 from '@/assets/images/interim-session/is-5-3.webp'
import is5_4 from '@/assets/images/interim-session/is-5-4.webp'
import is5_5 from '@/assets/images/interim-session/is-5-5.webp'
import is5_6 from '@/assets/images/interim-session/is-5-6.webp'
import is5_7 from '@/assets/images/interim-session/is-5-7.webp'
import is5_8 from '@/assets/images/interim-session/is-5-8.webp'
import is5_9 from '@/assets/images/interim-session/is-5-9.webp'

import is6_1 from '@/assets/images/interim-session/DSC02251.JPG'
import is6_2 from '@/assets/images/interim-session/DSC02281.JPG'
import is6_3 from '@/assets/images/interim-session/DSC02353.JPG'
import is6_4 from '@/assets/images/interim-session/DSC02388.JPG'
import is6_5 from '@/assets/images/interim-session/DSC02454.JPG'
import is6_6 from '@/assets/images/interim-session/DSC02629.JPG'
import is6_7 from '@/assets/images/interim-session/DSC03099.JPG'
import is6_8 from '@/assets/images/interim-session/DSC03437.JPG'

import is7Cover from '@/assets/images/interim-session/is-7.webp'
import is7Hero from '@/assets/images/interim-session/is-7-hero.webp'
import is7_1 from '@/assets/images/interim-session/is-7-1.webp'
import is7_2 from '@/assets/images/interim-session/is-7-2.webp'
import is7_3 from '@/assets/images/interim-session/is-7-3.webp'
import is7_4 from '@/assets/images/interim-session/is-7-4.webp'
import is7_5 from '@/assets/images/interim-session/is-7-5.webp'
import is7_6 from '@/assets/images/interim-session/is-7-6.webp'
import is7_7 from '@/assets/images/interim-session/is-7-7.webp'
import is7_8 from '@/assets/images/interim-session/is-7-8.webp'

export type StatCard = { value: string; label: Translation }

export type Initiative = { title: Translation; description: Translation }

export type LegalBasis = { text: Translation; docHref: string }

export type ContentBlock =
    | { type: 'text' | 'quote'; text: Translation }
    /** Inline list inside the article (e.g. working group reports): **title** — description */
    | { type: 'list'; title?: Translation; items: Initiative[] }

export type InterimSessionDetail = {
    heroImage?: string
    /** background-position for the hero image, so faces are not cropped (default: center) */
    heroImagePosition?: string
    heroTitle?: Translation
    gallery?: string[]
    paragraph: Translation
    /** Optional heading above the stat cards */
    statsTitle?: Translation
    stats: StatCard[]
    contentBlocks?: ContentBlock[]
    initiatives?: Initiative[]
    roadmap?: Initiative[]
    legalBasis?: LegalBasis
}

export type InterimSession = {
    id: number
    code: string
    cover: string
    date: Translation
    note: Translation
    hasDetail: boolean
    detail?: InterimSessionDetail
}

export const interimSessions: InterimSession[] = [
    {
        id: 1,
        code: 'IS-1',
        cover: is1Cover,
        date: {
            en: '20 November 2019',
            ru: '20 ноября 2019',
            uz: '2019-yil 20-noyabr',
        },
        note: {
            en: 'The first interim session after the Council was established: priority areas, the format of engagement with investors, and the procedure for preparing proposals were defined',
            ru: 'Первая промежуточная сессия после учреждения Совета: определены приоритетные направления, формат взаимодействия с инвесторами и порядок подготовки предложений',
            uz: 'Kengaş taşkil etilgandan keyingi birinçi oraliq sessiya: ustuvor yönalişlar, investorlar bilan hamkorlik formati va takliflarni tayyorlaş tartibi belgilandi',
        },
        hasDetail: false,
    },
    {
        id: 2,
        code: 'IS-2',
        cover: img5Hero,
        date: { en: '2022', ru: '2022', uz: '2022' },
        note: {
            en: 'Progress on the implementation of approved initiatives and preparations for the next plenary session were reviewed',
            ru: 'Рассмотрен ход реализации утверждённых инициатив и подготовка к следующей пленарной сессии',
            uz: 'Tasdiqlangan taşabbuslar ijrosi va navbatdagi plenar sessiyaga tayyorgarlik körib çiqildi',
        },
        hasDetail: false,
    },
    {
        id: 3,
        code: 'IS-3',
        cover: is3Cover,
        date: {
            en: '29 August 2023',
            ru: '29 августа 2023',
            uz: '2023-yil 29-avgust',
        },
        note: {
            en: 'Results on priority areas and preparations for the 2024 plenary session were reviewed',
            ru: 'Рассмотрены результаты по приоритетным направлениям и подготовка к пленарной сессии 2024 года',
            uz: 'Ustuvor yönalişlar böyiça natijalar va 2024-yilgi plenar sessiyaga tayyorgarlik körib çiqildi',
        },
        hasDetail: false,
    },
    {
        id: 4,
        code: 'IS-4',
        cover: is4Cover,
        date: {
            en: '8 November 2024',
            ru: '8 ноября 2024',
            uz: '2024-yil 8-noyabr',
        },
        note: {
            en: 'The outcomes of the working groups, new investor proposals, and priorities for the upcoming period were discussed',
            ru: 'Обсуждены итоги работы рабочих групп, новые предложения инвесторов и приоритеты на предстоящий период',
            uz: 'Işçi guruhlar natijalari, investorlarning yangi takliflari va kelgusi davr uçun ustuvorliklar muhokama qilindi',
        },
        hasDetail: false,
    },
    {
        id: 5,
        code: 'IS-5',
        cover: is5Cover,
        date: {
            en: '19 November 2025',
            ru: '19 ноября 2025',
            uz: '2025-yil 19-noyabr',
        },
        note: {
            en: 'Minutes No. 1 (approved 23 January 2026). Roadmap — 21 initiatives across 8 working groups; new groups established (circular economy, AI, creative industries accelerator) and the RAIC-CAC alliance',
            ru: 'Протокол № 1 (утверждён 23.01.2026). Дорожная карта — 21 инициатива в 8 рабочих группах; созданы новые группы (циркулярная экономика, ИИ, акселератор креативных индустрий) и альянс RAIC-CAC',
            uz: '1-son bayonnoma (23.01.2026 tasdiqlangan). Yöl xaritasi — 8 ta işçi guruh böyiça 21 taşabbus; yangi guruhlar taşkil etildi (aylanma iqtisodiyot, sun’iy intellekt, kreativ industriyalar akseleratori) va RAIC-CAC ittifoqi',
        },
        hasDetail: true,
        detail: {
            heroImage: img5Hero,
            gallery: [is5_1, is5_2, is5_3, is5_4, is5_5, is5_6, is5_7, is5_8, is5_9],
            heroTitle: {
                en: 'V Interim Session of the Council',
                ru: 'V промежуточная сессия Совета',
                uz: 'Kengaşning V oraliq sessiyasi',
            },
            paragraph: {
                en: 'The fifth interim session of the Council was chaired by the Minister of Investment, Industry and Trade L. Kudratov. Protocol No. 1 was approved on 23 January 2026. At the session, the interagency working groups presented their results, and Council members put forward a number of strategic initiatives.',
                ru: 'Пятая промежуточная сессия Совета прошла под председательством министра инвестиций, промышленности и торговли Л. Кудратова. Протокол № 1 утверждён 23 января 2026 года. На сессии межведомственные рабочие группы представили свои результаты, а члены Совета выдвинули ряд стратегических инициатив.',
                uz: 'Kengaşning beşinçi oraliq sessiyasi investitsiyalar, sanoat va savdo vaziri L. Qudratov raisligida ötdi. 1-son bayonnoma 2026-yil 23-yanvarda tasdiqlandi. Sessiyada idoralararo işçi guruhlar öz natijalarini taqdim etdi, Kengaş a’zolari esa bir qator strategik taşabbuslarni ilgari surdi.',
            },
            stats: [
                {
                    value: '21',
                    label: {
                        en: 'initiatives in the roadmap (Appendix No. 1)',
                        ru: 'инициатив в дорожной карте (Приложение № 1)',
                        uz: 'yöl xaritasidagi taşabbuslar (1-ilova)',
                    },
                },
                {
                    value: '3',
                    label: {
                        en: 'new working groups',
                        ru: 'новые рабочие группы',
                        uz: 'yangi işçi guruhlar',
                    },
                },
                {
                    value: '8',
                    label: {
                        en: 'interagency groups presented their results',
                        ru: 'межведомственные группы представили свои результаты',
                        uz: 'idoralararo guruhlar öz natijalarini taqdim etdi',
                    },
                },
            ],
            initiatives: [
                {
                    title: {
                        en: 'Regional Alliance of Investment Councils of Central Asia and the Caucasus (RAIC-CAC)',
                        ru: 'Региональный альянс инвестиционных советов Центральной Азии и Кавказа (RAIC-CAC)',
                        uz: 'Markaziy Osiyo va Kavkaz investitsiya kengaşlari mintaqaviy ittifoqi (RAIC-CAC)',
                    },
                    description: {
                        en: 'harmonisation of investment-climate approaches and cross-border coordination. Curator — Asian Development Bank. Official launch — at the V TIIF.',
                        ru: 'гармонизация подходов к инвестиционному климату и трансграничная координация. Куратор — Азиатский банк развития. Официальный запуск — на V ТИИФ.',
                        uz: 'investitsiya muhitiga yondaşuvlarni uyğunlaştiriş va çegaralararo muvofiqlaştiriş. Kurator — Osiyo taraqqiyot banki. Rasmiy start — V TIIF doirasida.',
                    },
                },
                {
                    title: {
                        en: '"Circular Economy" working group',
                        ru: 'Рабочая группа «Циркулярная экономика»',
                        uz: '“Aylanma iqtisodiyot” işçi guruhi',
                    },
                    description: {
                        en: 'analysis and adaptation of leading international practices; establishment of the FIC "Circular Economy" award. Curator — Coca-Cola.',
                        ru: 'анализ и адаптация ведущих международных практик; учреждение премии СИИ «Циркулярная экономика». Куратор — Coca-Cola.',
                        uz: 'ilğor xalqaro tajribalarni tahlil qiliş va moslaştiriş; XIK “Aylanma iqtisodiyot” mukofotini ta’sis etiş. Kurator — Coca-Cola.',
                    },
                },
                {
                    title: {
                        en: '"Creative Industries Accelerator" working group',
                        ru: 'Рабочая группа «Акселератор креативных индустрий»',
                        uz: '“Kreativ industriyalar akseleratori” işçi guruhi',
                    },
                    description: {
                        en: 'transforming creative sectors into investment- and export-oriented industries within five years. Curator — Foundation for the Development of Culture and Art.',
                        ru: 'преобразование креативных отраслей в инвестиционно- и экспортно-ориентированные в течение пяти лет. Куратор — Фонд развития культуры и искусства.',
                        uz: 'kreativ tarmoqlarni beş yil içida investitsiya va eksportga yönaltirilgan sohalarga aylantiriş. Kurator — Madaniyat va san’atni rivojlantiriş jamğarmasi.',
                    },
                },
                {
                    title: {
                        en: 'Artificial Intelligence working group',
                        ru: 'Рабочая группа по искусственному интеллекту',
                        uz: 'Sun’iy intellekt işçi guruhi',
                    },
                    description: {
                        en: 'study and adaptation of global AI practices. Curator — EY.',
                        ru: 'изучение и адаптация мировых практик в области ИИ. Куратор — EY.',
                        uz: 'jahon sun’iy intellekt tajribalarini örganiş va moslaştiriş. Kurator — EY.',
                    },
                },
                {
                    title: {
                        en: '"Skills of the Future" national open platform',
                        ru: 'Национальная открытая платформа «Навыки будущего»',
                        uz: '“Kelajak könikmalari” milliy oçiq platformasi',
                    },
                    description: {
                        en: 'development of ten key competencies. Curators — Yandex, OTP Group.',
                        ru: 'развитие десяти ключевых компетенций. Кураторы — Yandex, OTP Group.',
                        uz: 'önta asosiy kompetensiyani rivojlantiriş. Kuratorlar — Yandex, OTP Group.',
                    },
                },
            ],
            roadmap: [
                {
                    title: {
                        en: 'Corporate governance (Franklin Templeton)',
                        ru: 'Корпоративное управление (Franklin Templeton)',
                        uz: 'Korporativ boşqaruv (Franklin Templeton)',
                    },
                    description: {
                        en: 'training programmes for corporate secretaries and IFRS, capital market development.',
                        ru: 'программы обучения корпоративных секретарей и МСФО, развитие рынка капитала.',
                        uz: 'korporativ kotiblar va IFRS böyiça öquv dasturlari, kapital bozorini rivojlantiriş.',
                    },
                },
                {
                    title: {
                        en: 'Tax administration (EY)',
                        ru: 'Налоговое администрирование (EY)',
                        uz: 'Soliq ma’muriyatçiligi (EY)',
                    },
                    description: {
                        en: 'simplification of tax-residency certificates; tax rules for PPP projects.',
                        ru: 'упрощение сертификатов налогового резидентства; налоговые правила для проектов ГЧП.',
                        uz: 'soliq rezidentligi sertifikatlarini soddalaştiriş; DXŞ loyihalari uçun soliq qoidalari.',
                    },
                },
                {
                    title: {
                        en: 'Responsible business conduct (Crowe)',
                        ru: 'Ответственное ведение бизнеса (Crowe)',
                        uz: 'Mas’uliyatli biznes yuritiş (Crowe)',
                    },
                    description: {
                        en: 'draft decree on the phased adoption of RBC standards.',
                        ru: 'проект указа о поэтапном внедрении стандартов ОВБ.',
                        uz: 'RBC standartlarini bosqiçma-bosqiç joriy etiş böyiça farmon loyihasi.',
                    },
                },
                {
                    title: {
                        en: 'Alternative investment funds (Vision Invest)',
                        ru: 'Альтернативные инвестиционные фонды (Vision Invest)',
                        uz: 'Muqobil investitsiya fondlari (Vision Invest)',
                    },
                    description: {
                        en: 'turning Uzbekistan into a regional hub for private and venture capital.',
                        ru: 'превращение Узбекистана в региональный хаб частного и венчурного капитала.',
                        uz: 'Özbekistonni xususiy va vençur kapitalning mintaqaviy markaziga aylantiriş.',
                    },
                },
                {
                    title: {
                        en: 'Energy (ACWA, EDF, China Energy)',
                        ru: 'Энергетика (ACWA, EDF, China Energy)',
                        uz: 'Energetika (ACWA, EDF, China Energy)',
                    },
                    description: {
                        en: 'private investment in electricity distribution; grid development plan; stability of the legal and tax regime.',
                        ru: 'частные инвестиции в распределение электроэнергии; план развития сетей; стабильность правового и налогового режима.',
                        uz: 'elektr energiyasini taqsimlaşga xususiy investitsiyalar; tarmoqlarni rivojlantiriş rejasi; huquqiy va soliq rejimining barqarorligi.',
                    },
                },
                {
                    title: {
                        en: 'Land allocation (Kosta Legal)',
                        ru: 'Выделение земли (Kosta Legal)',
                        uz: 'Yer ajratiş (Kosta Legal)',
                    },
                    description: {
                        en: 'simplification and acceleration of procedures, draft Strategy for the use of land resources.',
                        ru: 'упрощение и ускорение процедур, проект Стратегии использования земельных ресурсов.',
                        uz: 'jarayonlarni soddalaştiriş va tezlaştiriş, yer resurslaridan foydalaniş Strategiyasi loyihasi.',
                    },
                },
                {
                    title: {
                        en: 'Workforce development (OTP Group, Yandex)',
                        ru: 'Развитие рабочей силы (OTP Group, Yandex)',
                        uz: 'Işçi kuçini rivojlantiriş (OTP Group, Yandex)',
                    },
                    description: {
                        en: 'national internship portal; open educational platform; Fund for mandatory technical internships.',
                        ru: 'национальный портал стажировок; открытая образовательная платформа; Фонд обязательных технических стажировок.',
                        uz: 'milliy amaliyot portali; oçiq ta’lim platformasi; majburiy texnik amaliyotlar jamğarmasi.',
                    },
                },
                {
                    title: {
                        en: 'Collateral legislation (BDO, EY, Uzum, TBC)',
                        ru: 'Залоговое законодательство (BDO, EY, Uzum, TBC)',
                        uz: 'Garov qonunçiligi (BDO, EY, Uzum, TBC)',
                    },
                    description: {
                        en: 'new types of collateral; Islamic finance (Green Sukuk, Takaful); securitisation; secure data exchange.',
                        ru: 'новые виды залога; исламские финансы (Green Sukuk, Takaful); секьюритизация; безопасный обмен данными.',
                        uz: 'yangi garov turlari; islom moliyasi (Green Sukuk, Takaful); sekyuritizatsiya; xavfsiz ma’lumot almaşinuvi.',
                    },
                },
            ],
            legalBasis: {
                text: {
                    en: 'Based on the Presidential Resolution of 18.07.2025 (entered into force on 21.07.2025) — PP-226',
                    ru: 'На основании постановления Президента от 18.07.2025 (вступило в силу 21.07.2025) — ПП-226',
                    uz: 'Prezidentning 18.07.2025-yildagi qarori asosida (21.07.2025-yilda kuçga kirgan) — PQ-226',
                },
                docHref: '/results/documents',
            },
        },
    },
    {
        id: 6,
        code: 'IS-6',
        cover: is6Cover,
        date: {
            en: '18 May 2026',
            ru: '18 мая 2026',
            uz: '2026-yil 18-may',
        },
        note: {
            en: 'Chaired for the first time by Deputy Prime Minister J. Khodjaev. 116 initiatives presented and adopted',
            ru: 'Впервые прошла под председательством заместителя Премьер-министра Ж. Ходжаева. Представлено и принято 116 инициатив',
            uz: 'Birinçi marta Boş vazir örinbosari J. Xöjayev raisligida ötdi. 116 taşabbus taqdim etildi va qabul qilindi',
        },
        hasDetail: true,
        detail: {
            heroImage: img6Hero,
            heroTitle: {
                en: 'VI Interim Session of the Council',
                ru: 'VI промежуточная сессия Совета',
                uz: 'Kengaşning VI oraliq sessiyasi',
            },
            gallery: [is6_1, is6_2, is6_3, is6_4, is6_5, is6_6, is6_7, is6_8],
            paragraph: {
                en: 'On 18 May, the Foreign Investors Council under the President of the Republic of Uzbekistan held an Interim Session with the Deputy Prime Minister of the Republic of Uzbekistan, H.E. Mr. Jamshid Khodjaev, dedicated to the review of initiatives advanced by our membership ahead of the IV Plenary.',
                ru: '18 мая Совет иностранных инвесторов при Президенте Республики Узбекистан провёл промежуточную сессию с участием заместителя Премьер-министра Республики Узбекистан Джамшида Ходжаева, посвящённую рассмотрению инициатив, выдвинутых членами Совета в преддверии IV Пленарной сессии.',
                uz: '18-may kuni Özbekiston Respublikasi Prezidenti huzuridagi Xorijiy investorlar kengaşi Özbekiston Respublikasi Boş vaziri örinbosari Jamşid Xöjayev iştirokida oraliq sessiya ötkazdi; sessiya IV Plenar sessiya arafasida a’zolarimiz ilgari surgan taşabbuslarni körib çiqişga bağişlandi.',
            },
            stats: [],
            contentBlocks: [
                {
                    type: 'text',
                    text: {
                        en: '120 initiatives were developed. The thematic blocks covered priorities identified by Council members as key for the next stage of investment climate development — from regulatory and administrative reform to sectoral and cross-border issues.',
                        ru: 'Было разработано 120 инициатив. Тематические блоки охватили приоритеты, определённые членами Совета как ключевые для следующего этапа развития инвестиционного климата — от регуляторных и административных реформ до отраслевых и трансграничных вопросов.',
                        uz: '120 ta taşabbus işlab çiqildi. Mavzuli bloklar Kengaş a’zolari investitsiya muhitini rivojlantirişning keyingi bosqiçi uçun kalit deb belgilagan ustuvorliklarni qamrab oldi — tartibga soliş va ma’muriy islohotlardan tortib tarmoq va çegaralararo masalalargaça.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'Each block opened with proposals from working group leaders, followed by responses from the government side and open discussion with participants.',
                        ru: 'Каждый блок открывался предложениями руководителей рабочих групп, за которыми следовали ответы со стороны правительства и открытое обсуждение с участниками.',
                        uz: 'Har bir blok işçi guruh rahbarlarining takliflari bilan boşlandi, söngra hukumat tomonining javoblari va iştirokçilar bilan oçiq muhokama bölib ötdi.',
                    },
                },
                {
                    type: 'quote',
                    text: {
                        en: "The outcome: the initiatives received the Government's support across the board, with implementation pathways to be reflected in the Plenary's deliverables.",
                        ru: 'Итог: инициативы получили всестороннюю поддержку Правительства, а пути их реализации будут отражены в итоговых документах Пленарной сессии.',
                        uz: 'Natija: taşabbuslar Hukumatning har tomonlama qöllab-quvvatlaşiga sazovor böldi, ularni amalga oşiriş yöllari esa Plenar sessiya yakuniy hujjatlarida aks etadi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'This is the model the FIC was built for — a Council where investor priorities are heard at the highest level and converted into commitments that move.',
                        ru: 'Именно для этого и создавался СИИ — Совет, где приоритеты инвесторов слышны на самом высоком уровне и превращаются в конкретные обязательства.',
                        uz: 'XIK aynan şu maqsadda tuzilgan — investorlar ustuvorliklari eng yuqori darajada eşitiladigan va aniq majburiyatlarga aylanadigan Kengaş.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'The Council now turns to the Fourth Plenary Session on 18 June 2026 in Tashkent, to be chaired by H.E. President Shavkat Mirziyoyev and co-chaired by EBRD President Ms. Odile Renaud-Basso.',
                        ru: 'Теперь Совет готовится к Четвёртой пленарной сессии, которая пройдёт 18 июня 2026 года в Ташкенте под председательством Президента Шавката Мирзиёева и сопредседательством Президента ЕБРР Одиль Рено-Бассо.',
                        uz: 'Endi Kengaş 2026-yil 18-iyunda Toşkentda bölib ötadigan Törtinçi plenar sessiyaga tayyorgarlik körmoqda; unga Prezident Şavkat Mirziyoyev raislik qiladi, EBRD prezidenti Odil Reno-Basso esa hamraislik qiladi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'With gratitude to Deputy Prime Minister Khodjaev, to Mr. Andi Aranitasi (EBRD Head of Uzbekistan) for moderating, and to the FIC members whose preparation made the day count.',
                        ru: 'С благодарностью заместителю Премьер-министра Ходжаеву, г-ну Анди Аранитаси (глава ЕБРР в Узбекистане) за модерацию и членам СИИ, чья подготовка сделала этот день значимым.',
                        uz: 'Boş vazir örinbosari Xöjayevga, moderatorlik qilgani uçun janob Andi Aranitasiga (EBRDning Özbekistondagi rahbari) va tayyorgarligi bilan bu kunni mazmunli qilgan XIK a’zolariga minnatdorçilik bildiramiz.',
                    },
                },
            ],
        },
    },
    {
        id: 7,
        code: 'IS-7',
        cover: is7Cover,
        date: {
            en: '25 November 2026',
            ru: '25 ноября 2026',
            uz: '2026-yil 25-noyabr',
        },
        note: {
            en: 'Opened by Minister L. Kudratov with all 45 Council members. The co-chairs of the working groups reported on progress; ITOCHU and Deutsche Bank joined the Council',
            ru: 'Открыл министр Л. Кудратов при участии всех 45 членов Совета. Сопредседатели рабочих групп доложили о ходе работы; новыми членами Совета стали ITOCHU и Deutsche Bank',
            uz: 'Majlisni vazir L. Qudratov oçib berdi, unda Kengaşning barça 45 a’zosi iştirok etdi. 11 ta işçi guruh hamraislari ma’ruza qildi; ITOCHU va Deutsche Bank Kengaşning yangi a’zolari böldi',
        },
        hasDetail: true,
        detail: {
            heroImage: is7Hero,
            heroImagePosition: 'center 40%',
            heroTitle: {
                en: 'VII Interim Session of the Council',
                ru: 'VII промежуточная сессия Совета',
                uz: 'Kengaşning VII oraliq majlisi',
            },
            gallery: [is7_1, is7_2, is7_3, is7_4, is7_5, is7_6, is7_7, is7_8],
            paragraph: {
                en: 'On 25 November, the VII Interim Session of the Foreign Investors Council under the President of the Republic of Uzbekistan took place in Tashkent. All 45 members of the Council took part, together with representatives of international financial institutions and government agencies, to review progress on the road to the 5th Plenary Session.',
                ru: '25 ноября в Ташкенте состоялась VII промежуточная сессия Совета иностранных инвесторов при Президенте Республики Узбекистан. В ней приняли участие все 45 членов Совета, а также представители международных финансовых институтов и государственных ведомств. Участники подвели промежуточные итоги работы на пути к V Пленарной сессии.',
                uz: '25-noyabr kuni Toşkentda Özbekiston Respublikasi Prezidenti huzuridagi Xorijiy investorlar kengaşining VII oraliq majlisi bölib ötdi. Unda Kengaşning barça 45 a’zosi, şuningdek xalqaro moliya institutlari va davlat idoralari vakillari iştirok etdi. Iştirokçilar V Yalpi majlisga qadar amalga oşirilgan işlarning oraliq yakunlarini sarhisob qilişdi.',
            },
            statsTitle: {
                en: 'The 2025/2026 plenary year in figures',
                ru: 'Пленарный год 2025/2026 в цифрах',
                uz: '2025/2026 yalpi yili raqamlarda',
            },
            stats: [
                {
                    value: '45',
                    label: {
                        en: 'members of the Association — investor engagement up fivefold',
                        ru: 'членов Ассоциации — вовлечённость инвесторов выросла в пять раз',
                        uz: 'Assotsiatsiya a’zosi — investorlar faolligi besh barobar oşdi',
                    },
                },
                {
                    value: '12',
                    label: {
                        en: 'inter-agency working groups',
                        ru: 'межведомственных рабочих групп',
                        uz: 'idoralararo işçi guruh',
                    },
                },
                {
                    value: '120',
                    label: {
                        en: 'investor initiatives worked through with government agencies',
                        ru: 'инициатив инвесторов проработаны с государственными ведомствами',
                        uz: 'investor taşabbusi davlat idoralari bilan birgalikda işlab çiqildi',
                    },
                },
                {
                    value: '8',
                    label: {
                        en: 'legal acts developed with the Council’s participation',
                        ru: 'нормативно-правовых актов разработано при участии Совета',
                        uz: 'normativ-huquqiy hujjat Kengaş iştirokida işlab çiqildi',
                    },
                },
                {
                    value: '41',
                    label: {
                        en: 'new initiatives prepared since the 4th Plenary Session',
                        ru: 'новая инициатива подготовлена после IV Пленарной сессии',
                        uz: 'yangi taşabbus IV Yalpi majlisdan keyin tayyorlandi',
                    },
                },
                {
                    value: '7',
                    label: {
                        en: 'countries united in the Regional Alliance of Investment Councils of Central Asia and the Caucasus',
                        ru: 'стран объединил Региональный альянс инвестиционных советов Центральной Азии и Кавказа',
                        uz: 'davlat Markaziy Osiyo va Kavkaz investitsiya kengaşlarining mintaqaviy ittifoqida birlaşdi',
                    },
                },
            ],
            contentBlocks: [
                {
                    type: 'text',
                    text: {
                        en: 'The session was opened by H.E. Laziz Kudratov, Minister of Investment, Industry and Trade of the Republic of Uzbekistan, and moderated by Andi Aranitasi, Director, Head of Uzbekistan, EBRD. Welcoming remarks were also delivered by Kanokpan Lao-Araya, Country Director for Uzbekistan, Asian Development Bank, and Neil McKain, Regional Manager for Uzbekistan and Turkmenistan, International Finance Corporation.',
                        ru: 'Сессию открыл Министр инвестиций, промышленности и торговли Республики Узбекистан Лазиз Кудратов. Модератором выступил Анди Аранитаси, директор, глава представительства ЕБРР в Узбекистане. С приветственным словом также выступили Канокпан Лао-Арая, страновой директор Азиатского банка развития по Узбекистану, и Нил МакКейн, региональный менеджер Международной финансовой корпорации по Узбекистану и Туркменистану.',
                        uz: 'Majlisni Özbekiston Respublikasi investitsiyalar, sanoat va savdo vaziri Laziz Qudratov oçib berdi. Majlis moderatori — YTTBning Özbekistondagi vakolatxonasi rahbari, direktori Andi Aranitasi. Şuningdek, Osiyo taraqqiyot bankining Özbekiston böyiça mamlakat direktori Kanokpan Lao-Araya va Xalqaro moliya korporatsiyasining Özbekiston va Turkmaniston böyiça mintaqaviy menejeri Nil Makkeyn tabrik sözi bilan çiqiş qildi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'Aziz Gafurov, Head of the FIC Secretariat, presented “Foreign Investors Council – A Platform of Opportunities”, outlining the results of the 2025/2026 plenary year. Over the year, 3 new analytical reports were published, including “Building TIFC around Investor Needs”.',
                        ru: 'Руководитель Секретариата СИИ Азиз Гафуров представил доклад «Совет иностранных инвесторов – платформа возможностей» и итоги пленарного года 2025/2026. За год выпущены 3 новых аналитических доклада, в том числе «Building TIFC around Investor Needs».',
                        uz: 'XIK Kotibiyati rahbari Aziz Ğafurov “Xorijiy investorlar kengaşi — imkoniyatlar platformasi” mavzusida ma’ruza qilib, 2025/2026 yalpi yili yakunlarini taqdim etdi. Yil davomida 3 ta yangi tahliliy hisobot, jumladan “Building TIFC around Investor Needs” naşr etildi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'The co-chairs of 11 inter-agency working groups then reported on progress and next steps, followed by comments from Minister Kudratov and representatives of the relevant ministries and agencies.',
                        ru: 'Затем сопредседатели 11 межведомственных рабочих групп доложили о проделанной работе и дальнейших шагах. Доклады прокомментировали Министр Лазиз Кудратов и представители профильных министерств и ведомств.',
                        uz: 'Söngra 11 ta idoralararo işçi guruh hamraislari amalga oşirilgan işlar va keyingi qadamlar haqida ma’ruza qilişdi. Ma’ruzalar yuzasidan vazir Laziz Qudratov hamda tegişli vazirlik va idoralar vakillari öz fikrlarini bildirdi.',
                    },
                },
                {
                    type: 'list',
                    title: {
                        en: 'Working group reports',
                        ru: 'Доклады рабочих групп',
                        uz: 'Işçi guruhlar ma’ruzalari',
                    },
                    items: [
                        {
                            title: {
                                en: 'Development of the Alternative Investment Market',
                                ru: 'Развитие рынка альтернативных инвестиций',
                                uz: 'Muqobil investitsiyalar bozorini rivojlantiriş',
                            },
                            description: { en: 'Vision Invest', ru: 'Vision Invest', uz: 'Vision Invest' },
                        },
                        {
                            title: {
                                en: 'Further Improvement of the Financial Sector and Banking System',
                                ru: 'Дальнейшее совершенствование финансового сектора и банковской системы',
                                uz: 'Moliya sektori va bank tizimini yanada takomillaştiriş',
                            },
                            description: { en: 'TBC Bank Uzbekistan', ru: 'TBC Bank Uzbekistan', uz: 'TBC Bank Uzbekistan' },
                        },
                        {
                            title: {
                                en: 'Implementation of Responsible Business Conduct Rules',
                                ru: 'Внедрение правил ответственного ведения бизнеса',
                                uz: 'Mas’uliyatli tadbirkorlik qoidalarini joriy etiş',
                            },
                            description: { en: 'Crowe Uzbekistan', ru: 'Crowe Uzbekistan', uz: 'Crowe Uzbekistan' },
                        },
                        {
                            title: {
                                en: 'Development of the Draft Corporate Governance Code',
                                ru: 'Разработка проекта Кодекса корпоративного управления',
                                uz: 'Korporativ boşqaruv kodeksi loyihasini işlab çiqiş',
                            },
                            description: {
                                en: 'Curtis, Mallet-Prevost, Colt & Mosle LLP',
                                ru: 'Curtis, Mallet-Prevost, Colt & Mosle LLP',
                                uz: 'Curtis, Mallet-Prevost, Colt & Mosle LLP',
                            },
                        },
                        {
                            title: {
                                en: 'Improving Tax Policy',
                                ru: 'Совершенствование налоговой политики',
                                uz: 'Soliq siyosatini takomillaştiriş',
                            },
                            description: { en: 'EY', ru: 'EY', uz: 'EY' },
                        },
                        {
                            title: {
                                en: 'Improving Investment Policy',
                                ru: 'Совершенствование инвестиционной политики',
                                uz: 'Investitsiya siyosatini takomillaştiriş',
                            },
                            description: { en: 'EY', ru: 'EY', uz: 'EY' },
                        },
                        {
                            title: {
                                en: 'Land Issues',
                                ru: 'Земельные вопросы',
                                uz: 'Yer masalalari',
                            },
                            description: { en: 'Kosta Legal', ru: 'Kosta Legal', uz: 'Kosta Legal' },
                        },
                        {
                            title: {
                                en: 'Energy-Related Issues',
                                ru: 'Вопросы энергетики',
                                uz: 'Energetika masalalari',
                            },
                            description: {
                                en: 'EDF Power Solutions and ACWA Power',
                                ru: 'EDF Power Solutions и ACWA Power',
                                uz: 'EDF Power Solutions va ACWA Power',
                            },
                        },
                        {
                            title: {
                                en: 'Ecology and the Circular Economy',
                                ru: 'Экология и циркулярная экономика',
                                uz: 'Ekologiya va aylanma iqtisodiyot',
                            },
                            description: { en: 'Coca-Cola CCI', ru: 'Coca-Cola CCI', uz: 'Coca-Cola CCI' },
                        },
                        {
                            title: {
                                en: 'Digitalization and Artificial Intelligence',
                                ru: 'Цифровизация и искусственный интеллект',
                                uz: 'Raqamlaştiriş va sun’iy intellekt',
                            },
                            description: {
                                en: 'VEON (Beeline Uzbekistan)',
                                ru: 'VEON (Beeline Uzbekistan)',
                                uz: 'VEON (Beeline Uzbekistan)',
                            },
                        },
                        {
                            title: {
                                en: 'Development of the Tashkent International Financial Centre',
                                ru: 'Развитие Ташкентского международного финансового центра',
                                uz: 'Toşkent xalqaro moliya markazini rivojlantiriş',
                            },
                            description: { en: 'J.P. Morgan', ru: 'J.P. Morgan', uz: 'J.P. Morgan' },
                        },
                    ],
                },
                {
                    type: 'text',
                    text: {
                        en: 'During the tour de table “FIC 2026 Strategy Dialogue: Bridging Investor Perspectives and Policy Goals”, Council members put forward new proposals to further improve Uzbekistan’s investment climate.',
                        ru: 'В ходе круглого стола «Стратегический диалог СИИ 2026: сближение позиций инвесторов и целей государственной политики» члены Совета выдвинули новые предложения по дальнейшему улучшению инвестиционного климата Узбекистана.',
                        uz: '“XIK 2026 strategik muloqoti: investorlar qaraşlari va davlat siyosati maqsadlarini uyğunlaştiriş” mavzusidagi davra suhbati davomida Kengaş a’zolari Özbekiston investitsiya muhitini yanada yaxşilaş böyiça yangi takliflarni ilgari surdi.',
                    },
                },
                {
                    type: 'quote',
                    text: {
                        en: 'ITOCHU Corporation (Japan) and Deutsche Bank AG (Germany) were welcomed as new members of the Council and received their membership certificates.',
                        ru: 'Новыми членами Совета стали ITOCHU Corporation (Япония) и Deutsche Bank AG (Германия) — им вручены сертификаты членов Совета.',
                        uz: 'ITOCHU Corporation (Yaponiya) va Deutsche Bank AG (Germaniya) Kengaşning yangi a’zolari böldi — ularga Kengaş a’zoligi sertifikatlari topşirildi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'The session was closed by Minister Kudratov. Preparations are now under way for the 5th Plenary Session of the Council, to be held in June 2027 within the Tashkent International Investment Forum.',
                        ru: 'Сессию завершил Министр Лазиз Кудратов. Начата подготовка к V Пленарной сессии Совета, которая пройдёт в июне 2027 года в рамках Ташкентского международного инвестиционного форума.',
                        uz: 'Majlisni vazir Laziz Qudratov yakunladi. Kengaşning 2027-yil iyun oyida Toşkent xalqaro investitsiya forumi doirasida bölib ötadigan V Yalpi majlisiga tayyorgarlik boşlandi.',
                    },
                },
                {
                    type: 'text',
                    text: {
                        en: 'We thank all participants for their contribution to strengthening the dialogue between foreign investors and the Government of Uzbekistan.',
                        ru: 'Благодарим всех участников за вклад в укрепление диалога между иностранными инвесторами и Правительством Узбекистана.',
                        uz: 'Özbekiston Hukumati va xorijiy investorlar örtasidagi muloqotni mustahkamlaşga qöşgan hissalari uçun barça iştirokçilarga minnatdorlik bildiramiz.',
                    },
                },
            ],
        },
    },
]
