import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { NrSidebar } from '../components/nr';
import {
  LayoutDashboard, Grid3X3, BarChart2, Shield, Building2,
  FileText, Target, Sliders, MessageSquare, Search, Compass,
  BarChart3, Link2, Users, TrendingUp, LineChart, GitMerge, Star,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard',     href: '/',        icon: LayoutDashboard },
      { label: 'All Modules',   href: '/modules', icon: Grid3X3 },
    ],
  },
  {
    label: 'Technical SEO',
    items: [
      { label: 'E-E-A-T Signals',    href: '/modules/eeat_signals',       icon: Shield },
      { label: 'On-Page SEO',        href: '/modules/on_page_seo_scorer', icon: BarChart2 },
      { label: 'Site Architecture',  href: '/modules/site_architecture',  icon: Building2 },
      { label: 'Technical Audit',    href: '/modules/technical_seo_audit',icon: Sliders },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Content Insights',  href: '/modules/content_listing_insights',  icon: FileText },
      { label: 'Topical Authority', href: '/modules/topical_authority',         icon: Target },
      { label: 'Optimization',      href: '/modules/optimization_layer',        icon: Sliders },
      { label: 'Creative & Copy',   href: '/modules/creative_messaging_layer',  icon: MessageSquare },
    ],
  },
  {
    label: 'Keywords',
    items: [
      { label: 'Keyword Analysis',  href: '/modules/keyword_analysis',         icon: Search },
      { label: 'Search Intent',     href: '/modules/search_intent_classifier', icon: Compass },
      { label: 'SERP Features',     href: '/modules/serp_feature_analyzer',    icon: BarChart3 },
    ],
  },
  {
    label: 'Authority',
    items: [
      { label: 'Backlinks',     href: '/modules/backlink_intelligence', icon: Link2 },
      { label: 'Competitors',   href: '/modules/competitor_analysis',   icon: Users },
    ],
  },
  {
    label: 'Tracking',
    items: [
      { label: 'Rank Tracking',  href: '/modules/rank_tracking',         icon: TrendingUp },
      { label: 'Analytics',      href: '/modules/analytics_integration', icon: LineChart },
    ],
  },
  {
    label: 'Workflow',
    items: [
      { label: 'Unified Workflow', href: '/modules/unified_workflow_layer', icon: GitMerge },
      { label: 'Review Analysis',  href: '/modules/review_analysis',        icon: Star },
    ],
  },
];

export default function AppLayout() {
  const location = useLocation();
  const mainRef  = useRef(null);

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex" style={{ minHeight: '100vh', background: 'var(--surface-0)' }}>
      <NrSidebar groups={NAV_GROUPS} logo="NeuralRank" />
      <main ref={mainRef} className="flex-1 min-w-0 overflow-auto" style={{ height: '100vh' }}>
        <Outlet />
      </main>
    </div>
  );
}
