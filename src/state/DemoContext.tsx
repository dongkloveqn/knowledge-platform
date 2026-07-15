import { createContext, type ReactNode, use, useMemo, useReducer } from 'react';
import type { DemoAction, DemoState } from '../types/knowledge';
import { demoReducer, initialDemoState } from './demoState';

type DemoContextValue = {
  state: DemoState;
  dispatch: (action: DemoAction) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

type DemoProviderProps = {
  children: ReactNode;
  initialState?: DemoState;
};

export function DemoProvider({
  children,
  initialState = initialDemoState,
}: DemoProviderProps) {
  const [state, dispatch] = useReducer(demoReducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <DemoContext value={value}>{children}</DemoContext>;
}

export function useDemo(): DemoContextValue {
  const context = use(DemoContext);
  if (!context) throw new Error('useDemo must be used inside DemoProvider');
  return context;
}
