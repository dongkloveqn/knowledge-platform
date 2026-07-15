import { describe, expect, it } from 'vitest';
import { demoReducer, initialDemoState } from './demoState';

describe('demoReducer', () => {
  const triggerChange = (changeType: 'metric' | 'mapping' = 'metric') => {
    const changed = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType,
    });
    return demoReducer(changed, { type: 'MARK_PENDING_REVIEW' });
  };

  it('exposes sourceChanged before entering pending review', () => {
    const changed = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });

    expect(changed.stage).toBe('sourceChanged');
    expect(changed.reviewTasks).toHaveLength(0);

    const pending = demoReducer(changed, { type: 'MARK_PENDING_REVIEW' });
    expect(pending.stage).toBe('pendingReview');
    expect(pending.knowledge.status).toBe('待复核');
    expect(pending.knowledge.healthScore).toBe(68);
    expect(pending.reviewTasks).toHaveLength(1);
  });

  it('blocks every concurrent source change while a change is active', () => {
    const once = demoReducer(initialDemoState, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });
    const twice = demoReducer(once, {
      type: 'TRIGGER_CHANGE',
      changeType: 'mapping',
    });

    expect(twice).toBe(once);
  });

  it('does not create v1.1 before update is required', () => {
    const unchanged = demoReducer(initialDemoState, { type: 'CREATE_VERSION' });

    expect(unchanged.versions).toHaveLength(1);
    expect(unchanged.knowledge.version).toBe('v1.0');
  });

  it('keeps v1.0 current until v1.1 is published', () => {
    const pending = triggerChange();
    const required = demoReducer(pending, { type: 'REQUIRE_UPDATE' });
    const draft = demoReducer(required, { type: 'CREATE_VERSION' });

    expect(draft.stage).toBe('v1.1Draft');
    expect(draft.knowledge.version).toBe('v1.0');
    expect(draft.versions.at(-1)?.status).toBe('草稿');
  });

  it('publishes v1.1 and resets the entire demo', () => {
    const pending = triggerChange();
    const required = demoReducer(pending, { type: 'REQUIRE_UPDATE' });
    const draft = demoReducer(required, { type: 'CREATE_VERSION' });
    const published = demoReducer(draft, { type: 'PUBLISH_VERSION' });

    expect(published.knowledge.version).toBe('v1.1');
    expect(published.knowledge.healthScore).toBe(96);

    expect(
      demoReducer(published, {
        type: 'TRIGGER_CHANGE',
        changeType: 'metric',
      }),
    ).toBe(published);

    const reset = demoReducer(published, { type: 'RESET_DEMO' });
    expect(reset).toEqual(initialDemoState);
  });

  it('creates mapping-specific differences and advances the mapping asset version', () => {
    const required = demoReducer(triggerChange('mapping'), {
      type: 'REQUIRE_UPDATE',
    });
    const draft = demoReducer(required, { type: 'CREATE_VERSION' });
    expect(draft.versions.at(-1)?.changeSummary).toContain('score_v2');
    expect(draft.versions.at(-1)?.formula).toBe(
      initialDemoState.versions[0].formula,
    );

    const published = demoReducer(draft, { type: 'PUBLISH_VERSION' });
    expect(
      published.assets.find((asset) => asset.type === '字段映射')?.version,
    ).toBe('v1.5');
  });

  it('reopens the same review task without duplicating its id after no impact', () => {
    const firstPending = triggerChange('metric');
    const confirmed = demoReducer(firstPending, { type: 'CONFIRM_NO_IMPACT' });
    const changedAgain = demoReducer(confirmed, {
      type: 'TRIGGER_CHANGE',
      changeType: 'metric',
    });
    const pendingAgain = demoReducer(changedAgain, {
      type: 'MARK_PENDING_REVIEW',
    });

    expect(pendingAgain.reviewTasks).toHaveLength(1);
    expect(pendingAgain.reviewTasks[0]).toMatchObject({
      id: 'review-metric',
      status: '待处理',
    });
    expect(pendingAgain.changeEvents).toHaveLength(1);
  });

  it('resets lifecycle sample status with the complete demo', () => {
    const published = demoReducer(initialDemoState, {
      type: 'PUBLISH_LIFECYCLE_SAMPLE',
    });
    expect(published.lifecycleSampleStatus).toBe('已发布');

    expect(
      demoReducer(published, { type: 'RESET_DEMO' }).lifecycleSampleStatus,
    ).toBe('待审核');
  });
});
