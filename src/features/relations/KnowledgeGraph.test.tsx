import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { relationEdges, relationNodes } from '../../data/mockData';
import { KnowledgeGraph } from './KnowledgeGraph';

describe('KnowledgeGraph', () => {
  it('renders an accessible empty graph', () => {
    render(
      <KnowledgeGraph
        nodes={[]}
        edges={[]}
        visibleLayers={[]}
        selectedId=""
        onSelect={() => undefined}
      />,
    );
    expect(screen.getByText('区域绩效分关系与证据网络')).toBeInTheDocument();
  });

  it('keeps visible nodes keyboard selectable', () => {
    const onSelect = vi.fn();
    render(
      <KnowledgeGraph
        nodes={relationNodes}
        edges={relationEdges}
        visibleLayers={['business', 'semantic', 'physical', 'consumption']}
        selectedId="metric"
        onSelect={onSelect}
      />,
    );
    fireEvent.keyDown(
      screen.getByRole('button', { name: '区域绩效分，指标口径' }),
      {
        key: 'Enter',
      },
    );
    expect(onSelect).toHaveBeenCalledWith('metric');
    expect(
      screen.getByRole('button', { name: '区域绩效分，指标口径' }),
    ).toHaveAttribute('tabindex', '0');
  });
});
