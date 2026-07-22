import { ArrowRight, Network } from 'lucide-react';
import type { PageId } from '../../types/navigation';

type OntologySemanticFrameworkProps = {
  onNavigate: (page: PageId) => void;
};

export function OntologySemanticFramework({
  onNavigate,
}: OntologySemanticFrameworkProps) {
  const openSemanticPrimer = () => {
    onNavigate('knowledge-next');
    globalThis.requestAnimationFrame?.(() => {
      document
        .getElementById('kn-semantic-primer-title')
        ?.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <section
      aria-labelledby="ontology-semantic-framework-title"
      className="ontology-semantic-bridge"
    >
      <div className="ontology-semantic-bridge-icon">
        <Network size={21} />
      </div>
      <div>
        <span>05B · 从资格到机器表达</span>
        <h2 id="ontology-semantic-framework-title">
          从合格知识资产到 AI 可用事理模型
        </h2>
        <p>
          <strong>准入先于语义建模。</strong>
          先确认知识的价值、依据、边界、责任和版本，再按 AI
          任务选择表达、推理、查询、策略与评估能力。
        </p>
        <small>
          完整的 7+1 教学模块放在“知识的下一步”，这里不重复展开技术规范。
        </small>
      </div>
      <button onClick={openSemanticPrimer} type="button">
        去“知识的下一步”查看完整 7+1 <ArrowRight size={16} />
      </button>
    </section>
  );
}
