import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { AssetsPage } from './features/assets/AssetsPage';
import { ConsumptionPage } from './features/consumption/ConsumptionPage';
import { FreshnessPage } from './features/freshness/FreshnessPage';
import { LifecyclePage } from './features/lifecycle/LifecyclePage';
import { OverviewPage } from './features/overview/OverviewPage';
import { RelationsPage } from './features/relations/RelationsPage';
import { SourcesPage } from './features/sources/SourcesPage';
import { KnowledgeStandardsPage } from './features/standards/KnowledgeStandardsPage';
import { DemoProvider } from './state/DemoContext';
import type { PageId } from './types/navigation';

function PageContent({
  page,
  onNavigate,
}: {
  page: PageId;
  onNavigate: (page: PageId) => void;
}) {
  if (page === 'assets') return <AssetsPage onNavigate={onNavigate} />;
  if (page === 'sources') return <SourcesPage />;
  if (page === 'lifecycle') return <LifecyclePage />;
  if (page === 'relations') return <RelationsPage />;
  if (page === 'freshness') return <FreshnessPage />;
  if (page === 'consumption') return <ConsumptionPage />;
  if (page === 'standards') return <KnowledgeStandardsPage />;
  return <OverviewPage onNavigate={onNavigate} />;
}

export default function App() {
  const [page, setPage] = useState<PageId>('overview');
  return (
    <DemoProvider>
      <AppShell activePage={page} onNavigate={setPage}>
        <PageContent page={page} onNavigate={setPage} />
      </AppShell>
    </DemoProvider>
  );
}
