import type { KnowledgeStatus } from '../types/knowledge';

type StatusBadgeProps = {
  status: KnowledgeStatus | '运行中' | '待配置' | '权威' | '可信' | '参考';
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const tone =
    status === '已发布' ||
    status === '使用中' ||
    status === '运行中' ||
    status === '权威'
      ? 'success'
      : status === '待复核' || status === '待更新'
        ? 'review'
        : status === '待审核' || status === '候选' || status === '参考'
          ? 'warning'
          : status === '待配置'
            ? 'muted'
            : 'info';
  return <span className={`status-badge status-${tone}`}>{status}</span>;
}
