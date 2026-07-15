import { Check, ChevronRight, Play } from 'lucide-react';
import type { DemoStage } from '../types/knowledge';

const steps = [
  '平台总览',
  '查看资产',
  '查看知识卡片',
  '关系证据',
  '模拟变更',
  '知识复核',
  '生成版本',
  '可信消费',
];

function stageIndex(stage: DemoStage) {
  if (stage === 'initial') return 1;
  if (stage === 'sourceChanged' || stage === 'pendingReview') return 5;
  if (stage === 'updateRequired') return 6;
  if (stage === 'v1.1Draft') return 7;
  return 8;
}

type DemoGuideProps = {
  stage: DemoStage;
};

export function DemoGuide({ stage }: DemoGuideProps) {
  const current = stageIndex(stage);
  return (
    <section className="demo-guide" aria-label="演示进度">
      <div className="guide-title">
        <span>
          <Play size={13} fill="currentColor" />
        </span>
        <div>
          <strong>能力闭环演示</strong>
          <small>跟随区域绩效分完成一次知识保鲜</small>
        </div>
      </div>
      <div className="guide-steps">
        {steps.map((step, index) => (
          <div
            className={index + 1 <= current ? 'guide-step done' : 'guide-step'}
            key={step}
          >
            <span>{index + 1 < current ? <Check size={12} /> : index + 1}</span>
            <em>{step}</em>
            {index < steps.length - 1 ? <ChevronRight size={13} /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
