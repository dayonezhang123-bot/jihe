
export enum ModuleId {
  LAB = 'lab',
  VENN = 'venn',
  SLIDER = 'slider',
  GHOST = 'ghost',
  TRANSLATOR = 'translator'
}

export interface SetElement {
  id: string;
  value: string | number;
  type: 'number' | 'letter' | 'fruit';
  emoji?: string;
}

export interface Interval {
  start: number;
  end: number;
  isStartClosed: boolean;
  isEndClosed: boolean;
}
