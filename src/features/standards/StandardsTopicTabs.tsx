import type { PageId } from '../../types/navigation';

type StandardsTopicTabsProps = {
  activePage: 'standards' | 'standards-admission';
  onNavigate: (page: PageId) => void;
};

const topics: { id: StandardsTopicTabsProps['activePage']; label: string }[] = [
  { id: 'standards', label: '定义与论证' },
  { id: 'standards-admission', label: '粒度与分类准入' },
];

export function StandardsTopicTabs({
  activePage,
  onNavigate,
}: StandardsTopicTabsProps) {
  return (
    <nav className="standard-topic-tabs" aria-label="知识资产标准主题">
      {topics.map((topic) => (
        <button
          aria-label={topic.label}
          aria-current={activePage === topic.id ? 'page' : undefined}
          className={activePage === topic.id ? 'active' : undefined}
          key={topic.id}
          onClick={() => onNavigate(topic.id)}
          type="button"
        >
          {topic.label}
        </button>
      ))}
    </nav>
  );
}
