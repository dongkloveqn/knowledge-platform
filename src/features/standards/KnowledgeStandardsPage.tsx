import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { CaseJudgmentLab } from './CaseJudgmentLab';
import { ChallengeAccordion } from './ChallengeAccordion';
import { ConsensusBoard } from './ConsensusBoard';
import { DefinitionEvidence } from './DefinitionEvidence';
import { DefinitionLayers } from './DefinitionLayers';
import { EvidenceMatrix } from './EvidenceMatrix';
import { RelationalKnowledgeCase } from './RelationalKnowledgeCase';
import { StandardHero } from './StandardHero';
import { ValidityLayers } from './ValidityLayers';

export function KnowledgeStandardsPage() {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="knowledge-standards-page">
      <StandardHero />
      <CaseJudgmentLab resetKey={resetKey} />
      <DefinitionLayers />
      <DefinitionEvidence />
      <ChallengeAccordion resetKey={resetKey} />
      <EvidenceMatrix />
      <RelationalKnowledgeCase resetKey={resetKey} />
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
