import { RouteRecordRaw } from 'vue-router'
import aboutBlogImg from '../../assets/images/hero/about-blog.jpg'
import eventsImg from '../../assets/images/hero/ATM_9764.jpg'
import resultsImg from '../../assets/images/hero/SUT_7962.jpg'
import sessionImg from '../../assets/images/hero/ATM_9764.jpg'
import uzbekSideImg from '../../assets/images/hero/uzbek-side.jpg'
import initiativesImg from '../../assets/images/hero/initiatives.jpg'
import regionalAllianceImg from '../../assets/images/hero/regional-alliance.jpg'
import membersImg from '../../assets/images/hero/members.jpg'
import expertsImg from '../../assets/images/hero/experts.jpg'
import workingGroupsImg from '../../assets/images/hero/working-groups.jpg'
import interimSessionImg from '../../assets/images/hero/interim-session.jpg'
import weeklyResultsImg from '../../assets/images/hero/weekly-results.jpg'
import meetingsImg from '../../assets/images/hero/meetings.jpg'
import documentsImg from '../../assets/images/hero/documents.jpg'

// Public website (FIC) routes — rendered inside WebsiteLayout.
const websiteRoutes: RouteRecordRaw[] = [
    // ---- About the Council ----
    {
        path: '',
        name: 'home',
        component: () => import('../../views/website/home/Index.vue'),
        meta: { title: 'Home', noHero: true },
    },
    {
        path: 'fic-history',
        name: 'fic-history',
        component: () => import('../../views/website/fic-history/Index.vue'),
        meta: { title: 'FIC History', titleKey: 'nav.ficHistory', heroImage: aboutBlogImg },
    },
    {
        path: 'association',
        name: 'association',
        component: () => import('../../views/website/association/Index.vue'),
        meta: { title: 'Association', titleKey: 'nav.association', heroImage: aboutBlogImg },
    },
    {
        path: 'management',
        name: 'management',
        component: () => import('../../views/website/management/Index.vue'),
        meta: { title: 'Management', titleKey: 'nav.management', heroImage: aboutBlogImg },
    },
    {
        path: 'secretariat',
        name: 'secretariat',
        component: () => import('../../views/website/secretariat/Index.vue'),
        meta: { title: 'Secretariat', titleKey: 'nav.secretariat', heroImage: aboutBlogImg },
    },

    // ---- Council Members ----
    {
        path: 'council-members',
        name: 'council-members',
        component: () => import('../../views/website/council-members/Index.vue'),
        meta: { title: 'Council Members', titleKey: 'nav.councilMembers', descriptionKey: 'councilMembersPage.intro', heroImage: membersImg, heroImagePosition: 'center 55%' },
    },
    {
        path: 'council-members/uzbek-side',
        name: 'council-members-uzbek-side',
        component: () => import('../../views/website/council-members/uzbek-side/Index.vue'),
        meta: { title: 'Uzbek side', titleKey: 'nav.uzbekSide', descriptionKey: 'uzbekSidePage.intro', heroImage: uzbekSideImg },
    },
    {
        path: 'council-members/experts',
        name: 'council-members-experts',
        component: () => import('../../views/website/council-members/experts/Index.vue'),
        meta: { title: 'Experts', titleKey: 'nav.experts', descriptionKey: 'expertsPage.intro', heroImage: expertsImg, heroImagePosition: 'center 60%' },
    },
    {
        path: 'council-members/corporation',
        name: 'council-members-corporation',
        component: () => import('@/views/website/council-members/corporation/Index.vue'),
        meta: { title: 'Cooperation', titleKey: 'nav.corporation', descriptionKey: 'corporationPage.intro', heroImage: membersImg, heroImagePosition: 'center 55%' },
    },
    {
        path: 'council-members/corporation/3',
        name: 'council-members-corporation-detail',
        component: () => import('@/views/website/council-members/corporation/Detail.vue'),
        meta: { title: 'Cooperation', titleKey: 'nav.corporation', heroImage: eventsImg },
    },
    {
        // Slugs come from MEETINGS in corporation/meetingsData.ts
        path: 'council-members/corporation/:slug(raic-cac-strategic-session|amcham-memorandum|eurouz-memorandum|cafa-memorandum)',
        name: 'council-members-corporation-meeting',
        component: () => import('@/views/website/council-members/corporation/Meeting.vue'),
        meta: { title: 'Cooperation', titleKey: 'nav.corporation', heroImage: eventsImg },
    },
    {
        path: 'council-members/become-a-member',
        name: 'council-members-become',
        component: () => import('../../views/website/council-members/become-a-member/Index.vue'),
        meta: { title: 'Become a Member', titleKey: 'nav.becomeAMember', descriptionKey: 'becomeAMemberPage.intro', heroImage: membersImg, heroImagePosition: 'center 55%' },
    },

    // ---- Working Groups (single page, anchor sections) ----
    {
        path: 'working-groups',
        name: 'working-groups',
        component: () => import('../../views/website/working-groups/Index.vue'),
        meta: { title: 'Working Groups', titleKey: 'nav.workingGroups', heroImage: workingGroupsImg, heroImagePosition: 'center 80%' },
    },

    // ---- Results ----
    {
        path: 'results',
        name: 'results',
        component: () => import('../../views/website/results/Index.vue'),
        meta: { title: 'Council Results', titleKey: 'nav.councilResults', heroImage: resultsImg },
    },
    {
        path: 'results/initiatives',
        name: 'results-initiatives',
        component: () => import('../../views/website/results/initiatives/Index.vue'),
        meta: { title: 'Initiatives', titleKey: 'nav.initiatives', descriptionKey: 'resultsPage.initiativesPage.intro', heroImage: initiativesImg, heroImagePosition: 'center 72%' },
    },
    {
        path: 'results/investments',
        name: 'results-investments',
        component: () => import('../../views/website/results/investments/Index.vue'),
        meta: { title: 'Investments', titleKey: 'nav.investments', descriptionKey: 'resultsPage.investmentsPage.intro', heroImage: membersImg, heroImagePosition: 'center 55%' },
    },
    {
        path: 'results/documents',
        name: 'results-documents',
        component: () => import('../../views/website/results/documents/Index.vue'),
        meta: { title: 'Documents', titleKey: 'nav.documents', descriptionKey: 'resultsPage.documentsPage.intro', heroImage: documentsImg, heroImagePosition: 'center 60%' },
    },
    // Legacy path — the Regional Alliance used to live under Results.
    {
        path: 'results/regional-alliance',
        redirect: { name: 'regional-alliance' },
    },

    // ---- Regional Alliance (RAIC-CAC) ----
    {
        path: 'regional-alliance',
        name: 'regional-alliance',
        component: () => import('../../views/website/regional-alliance/Index.vue'),
        meta: { title: 'Regional Alliance (RAIC-CAC)', titleKey: 'regionalAlliancePage.heroShort', heroImage: regionalAllianceImg, heroImagePosition: 'center 67%' },
    },

    // ---- Events ----
    {
        path: 'events',
        name: 'events',
        component: () => import('../../views/website/events/Index.vue'),
        meta: { title: 'Calendar Plan', titleKey: 'nav.calendarPlan', heroImage: aboutBlogImg },
    },
    {
        path: 'events/plenary-sessions',
        name: 'events-plenary-sessions',
        component: () => import('../../views/website/events/plenary-sessions/Index.vue'),
        meta: { title: 'Plenary sessions', titleKey: 'nav.plenarySessions', descriptionKey: 'eventsPage.plenaryPage.intro', heroImage: membersImg, heroImagePosition: 'center 55%' },
    },
    {
        path: 'events/plenary-sessions/:id',
        name: 'events-plenary-session-detail',
        component: () => import('../../views/website/events/plenary-sessions/Detail.vue'),
        meta: { title: 'Plenary session', titleKey: 'nav.plenarySessions', heroImage: eventsImg },
    },
    {
        path: 'events/interim-session',
        name: 'events-interim-session',
        component: () => import('../../views/website/events/interim-session/Index.vue'),
        meta: { title: 'Interim session', titleKey: 'nav.interimSession', descriptionKey: 'eventsPage.interimPage.intro', heroImage: interimSessionImg, heroImagePosition: 'center 65%' },
    },
    {
        path: 'events/interim-session/:id',
        name: 'events-interim-session-detail',
        component: () => import('../../views/website/events/interim-session/Detail.vue'),
        meta: { title: 'Interim session', titleKey: 'nav.interimSession', heroImage: eventsImg, noHero: true },
    },
    {
        path: 'events/working-group-session',
        name: 'events-working-group-session',
        component: () => import('../../views/website/events/working-group-session/Index.vue'),
        meta: { title: 'Working group session', titleKey: 'nav.workingGroupSession', descriptionKey: 'eventsPage.wgSessionPage.intro', heroImage: workingGroupsImg, heroImagePosition: 'center 80%' },
    },
    {
        path: 'events/working-group-session/:id',
        name: 'events-working-group-session-detail',
        component: () => import('../../views/website/events/working-group-session/Detail.vue'),
        meta: { title: 'Working group session', titleKey: 'nav.workingGroupSession', noHero: true },
    },
    {
        path: 'events/meetings',
        name: 'events-meetings',
        component: () => import('../../views/website/events/meetings/Index.vue'),
        meta: { title: 'Meetings', titleKey: 'nav.meetings', descriptionKey: 'eventsPage.meetingsPage.intro', heroImage: meetingsImg, heroImagePosition: 'center 70%' },
    },
    {
        path: 'events/meetings/:id',
        name: 'events-meetings-detail',
        component: () => import('../../views/website/events/meetings/Detail.vue'),
        meta: { title: 'Meeting', titleKey: 'nav.meetings', noHero: true },
    },
    {
        path: 'events/weekly-results',
        name: 'events-weekly-results',
        component: () => import('../../views/website/events/weekly-results/Index.vue'),
        meta: { title: 'Weekly results', titleKey: 'nav.weeklyResults', descriptionKey: 'eventsPage.weeklyPage.intro', heroImage: weeklyResultsImg, heroImagePosition: 'center 62%' },
    },
    {
        path: 'events/weekly-results/:id',
        name: 'events-weekly-results-detail',
        component: () => import('../../views/website/events/weekly-results/Detail.vue'),
        meta: { title: 'Weekly result', titleKey: 'nav.weeklyResults', noHero: true },
    },

    // ---- Media ----
    {
        path: 'media',
        name: 'media',
        component: () => import('../../views/website/media/Index.vue'),
        meta: { title: 'News', titleKey: 'nav.news', descriptionKey: 'mediaPage.newsIntro', noHero: true },
    },
    {
        path: 'media/news/:id',
        name: 'media-news-detail',
        component: () => import('../../views/website/media/news/Detail.vue'),
        meta: { title: 'News', titleKey: 'nav.news', noHero: true },
    },
    {
        path: 'media/analytics',
        name: 'media-analytics',
        component: () => import('../../views/website/media/analytics/Index.vue'),
        meta: { title: 'Analytics and Articles', titleKey: 'nav.analyticsAndArticles', descriptionKey: 'mediaPage.analyticsPage.intro', noHero: true },
    },
    {
        path: 'media/analytics/:id',
        name: 'media-analytics-detail',
        component: () => import('../../views/website/media/analytics/Detail.vue'),
        meta: { title: 'Article', titleKey: 'nav.analyticsAndArticles', noHero: true },
    },
    {
        path: 'media/special-projects',
        name: 'media-special-projects',
        component: () => import('../../views/website/media/special-projects/Index.vue'),
        meta: { title: 'Special Projects', titleKey: 'nav.specialProjects', descriptionKey: 'mediaPage.specialProjectsPage.intro', noHero: true },
    },
    {
        path: 'media/blitz-interview',
        name: 'media-blitz-interview',
        component: () => import('../../views/website/media/blitz-interview/Index.vue'),
        meta: { title: 'Blitz interview', titleKey: 'nav.blitzInterview', descriptionKey: 'mediaPage.blitzPage.intro', noHero: true },
    },
    {
        path: 'media/reports',
        name: 'media-reports',
        component: () => import('../../views/website/media/reports/Index.vue'),
        meta: { title: 'Reports', titleKey: 'nav.reports', descriptionKey: 'mediaPage.reportsPage.intro', noHero: true },
    },

    // ---- Contact ----
    {
        path: 'contact',
        name: 'contact',
        component: () => import('../../views/website/contact/Index.vue'),
        meta: { title: 'Contact us', titleKey: 'nav.contact', noHero: true },
    },
]

export default websiteRoutes
