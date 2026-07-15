import { describe, expect, it } from 'vitest';
import { demoReducer, initialDemoState } from '../state/demoState';
import { runKnowledgeQuery } from './knowledgeQueries';

describe('runKnowledgeQuery', () => {
  it('supports all six knowledge consumption services', () => {
    const types = [
      'knowledge',
      'relation',
      'evidence',
      'version',
      'freshness',
      'context',
    ] as const;

    for (const type of types) {
      const response = runKnowledgeQuery(type, initialDemoState);
      expect(response.service).toBe(type);
      expect(response.knowledgeStatus).toBe('已发布');
      expect(response.permission).toEqual(
        expect.objectContaining({ visibility: 'RB 绩效激励成员' }),
      );
      expect(response.summary.relations).toBeGreaterThan(0);
      expect(response.summary.evidence).toBeGreaterThan(0);
      expect(response.trustBoundary).toContain('已发布');
    }
  });

  it('returns the six distinct trusted evidence items shown by the asset', () => {
    const response = runKnowledgeQuery('evidence', initialDemoState);

    expect(response.summary.evidence).toBe(6);
    expect(response.data).toEqual(
      expect.objectContaining({ count: 6, items: expect.any(Array) }),
    );
  });

  it('marks context as review required after a source change', () => {
    const changed = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });
    const pending = demoReducer(changed, { type: 'MARK_PENDING_REVIEW' });

    expect(runKnowledgeQuery('context', pending).trustStatus).toBe(
      'review_required',
    );
  });

  it('enforces trust boundaries during sourceChanged and draft stages', () => {
    const sourceChanged = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });
    expect(runKnowledgeQuery('knowledge', sourceChanged).trustStatus).toBe(
      'review_required',
    );

    const pending = demoReducer(sourceChanged, { type: 'MARK_PENDING_REVIEW' });
    const required = demoReducer(pending, { type: 'REQUIRE_UPDATE' });
    const draft = demoReducer(required, { type: 'CREATE_VERSION' });
    const response = runKnowledgeQuery('context', draft);
    expect(response.trustStatus).toBe('draft');
    expect(response.version).toBe('v1.0');
    expect(response.trustBoundary).toContain('不可视为已确认最新知识');
  });

  it('returns v1.1 after publishing the new version', () => {
    const changed = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });
    const pending = demoReducer(changed, { type: 'MARK_PENDING_REVIEW' });
    const required = demoReducer(pending, { type: 'REQUIRE_UPDATE' });
    const draft = demoReducer(required, { type: 'CREATE_VERSION' });
    const published = demoReducer(draft, { type: 'PUBLISH_VERSION' });

    expect(runKnowledgeQuery('version', published).version).toBe('v1.1');
    expect(runKnowledgeQuery('context', published).version).toBe('v1.1');
  });
});
