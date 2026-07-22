import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { PageId } from '../../types/navigation';
import { CaseJudgmentLab } from './CaseJudgmentLab';
import { ChallengeAccordion } from './ChallengeAccordion';
import { ConsensusBoard } from './ConsensusBoard';
import { DefinitionEvidence } from './DefinitionEvidence';
import { DefinitionLayers } from './DefinitionLayers';
import { OntologySemanticFramework } from './OntologySemanticFramework';
import { RelationalKnowledgeCase } from './RelationalKnowledgeCase';
import { StandardHero } from './StandardHero';
import { ValidityLayers } from './ValidityLayers';

type KnowledgeStandardsPageProps = {
  onNavigate: (page: PageId) => void;
};

export function KnowledgeStandardsPage({
  onNavigate,
}: KnowledgeStandardsPageProps) {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="knowledge-standards-page">
      <StandardHero onNavigate={onNavigate} />
      <CaseJudgmentLab resetKey={resetKey} />
      <DefinitionLayers />
      <DefinitionEvidence />
      <RelationalKnowledgeCase resetKey={resetKey} />
      <OntologySemanticFramework onNavigate={onNavigate} />
      <ChallengeAccordion resetKey={resetKey} />
      <ValidityLayers />
      <ConsensusBoard />
      <button
        className="standard-reset-button"
        onClick={() => setResetKey((value) => value + 1)}
        type="button"
      >
        <RotateCcw size={16} /> 重新开始讨论
      </button>
    </div>
  );
}
