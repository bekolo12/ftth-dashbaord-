export const COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#06b6d4',
  gray: '#6b7280',
  pending: '#f59e0b',
  inprogress: '#3b82f6',
  nodata: '#6b7280',
  mixed: '#8b5cf6'
};

export const PLANNED_FDT_COLORS = [
  '#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', 
  '#ef4444', '#ec4899', '#14b8a6', '#f97316', '#6366f1',
  '#84cc16', '#a855f7', '#22d3ee', '#fb923c', '#4ade80',
  '#c084fc', '#38bdf8', '#fbbf24'
];

export const FDT_PER_RING_DATA = [
  { name: 'Biji R1', value: 15 },
  { name: 'Biji R2', value: 18 },
  { name: 'Dora R2', value: 1 },
  { name: 'DoraR2', value: 3 },
  { name: 'ENTR2', value: 2 },
  { name: 'GZL R2', value: 9 },
  { name: 'SMR R1', value: 15 },
  { name: 'SMR R2', value: 16 },
  { name: 'SMR R3', value: 11 },
  { name: 'Sht R1', value: 15 },
  { name: 'Sht R2', value: 18 },
  { name: 'Sht R3', value: 13 },
  { name: 'Sht R4', value: 8 },
  { name: 'Sht R5', value: 5 },
  { name: 'Tik R1', value: 15 },
  { name: 'Tik R2', value: 18 },
  { name: 'Tik R3', value: 11 }
];

export const FAT_SUM_DATA = [
  { name: 'Biji R1', value: 597 },
  { name: 'Biji R2', value: 369 },
  { name: 'R2', value: 410 },
  { name: 'SMR R1', value: 586 },
  { name: 'SMR R2', value: 640 },
  { name: 'SMR R3', value: 120 },
  { name: 'Sht R1', value: 604 },
  { name: 'Tik R1', value: 592 },
  { name: 'Tik R2', value: 607 },
  { name: 'Tik R3', value: 351 }
];

export const QC_STATUS_DATA = [
  { name: 'Done', value: 115, color: COLORS.success },
  { name: 'Ongoing', value: 1, color: COLORS.warning },
  { name: 'Not Started', value: 90, color: COLORS.gray }
];

export const CW_FEEDER_DATA = [
  { name: 'Done', value: 9, color: COLORS.success },
  { name: 'Pending', value: 5, color: COLORS.warning },
  { name: 'In Progress', value: 1, color: COLORS.primary }
];

export const FIBER_DRILLING_DATA = [
  { ring: 'Biji R1', fiber: 73849, drilling: 69285 },
  { ring: 'Biji R2', fiber: 44688, drilling: 44690 },
  { ring: 'SMR R1', fiber: 38706, drilling: 43620 },
  { ring: 'SMR R2', fiber: 17519, drilling: 52920 },
  { ring: 'Sht R1', fiber: 44536, drilling: 42785 },
  { ring: 'Sht R2', fiber: 7237, drilling: 42440 },
  { ring: 'Tik R1', fiber: 62815, drilling: 56095 },
  { ring: 'Tik R2', fiber: 65103, drilling: 51765 },
  { ring: 'Tik R3', fiber: 20708, drilling: 22818 }
];

export const GR_STATUS_DATA = [
  { ring: 'Biji R1', done: 15, pending: 0 },
  { ring: 'Biji R2', done: 9, pending: 9 },
  { ring: 'SMR R1', done: 15, pending: 0 },
  { ring: 'SMR R2', done: 16, pending: 0 },
  { ring: 'SMR R3', done: 11, pending: 0 },
  { ring: 'Sht R1', done: 13, pending: 2 },
  { ring: 'Sht R2', done: 18, pending: 0 },
  { ring: 'Sht R3', done: 0, pending: 13 },
  { ring: 'Sht R4', done: 0, pending: 8 },
  { ring: 'Sht R5', done: 0, pending: 5 },
  { ring: 'Tik R1', done: 15, pending: 0 },
  { ring: 'Tik R2', done: 15, pending: 3 },
  { ring: 'Tik R3', done: 9, pending: 2 }
];

export const DL_DATA = [
  { ring: 'Biji R1', done: 15, in_progress: 0, no_status: 0 },
  { ring: 'Biji R2', done: 9, in_progress: 0, no_status: 0 },
  { ring: 'SMR R1', done: 9, in_progress: 6, no_status: 0 },
  { ring: 'SMR R2', done: 4, in_progress: 0, no_status: 0 },
  { ring: 'Sht R1', done: 13, in_progress: 0, no_status: 0 },
  { ring: 'Sht R2', done: 2, in_progress: 0, no_status: 0 },
  { ring: 'Tik R1', done: 15, in_progress: 0, no_status: 3 },
  { ring: 'Tik R2', done: 15, in_progress: 0, no_status: 0 },
  { ring: 'Tik R3', done: 4, in_progress: 4, no_status: 0 }
];

export const DURATION_DATA = [
  { ring: 'Tik R1', days: 108 },
  { ring: 'Sht R1', days: 89 },
  { ring: 'Tik R3', days: 43 },
  { ring: 'Biji R1', days: 41 },
  { ring: 'Tik R2', days: 30 },
  { ring: 'SMR R1', days: 29 },
  { ring: 'Biji R2', days: 6 }
];

export const FDT_STATUS_DATA: Record<string, { done: number; pending: number; noData?: boolean }> = {
  'Biji R1': { done: 15, pending: 0 },
  'Biji R2': { done: 10, pending: 8 },
  'CC': { done: 1, pending: 0 },
  'Dora R2': { done: 4, pending: 0 },
  'ENT R2': { done: 2, pending: 0 },
  'GZL R2': { done: 3, pending: 0 },
  'Feedr': { done: 7, pending: 0 },
  'SMR R1': { done: 15, pending: 0 },
  'SMR R2': { done: 16, pending: 0 },
  'SMR R3': { done: 4, pending: 5 },
  'Sht R1': { done: 13, pending: 2 },
  'Sht R2': { done: 16, pending: 0 },
  'Sht R3': { done: 0, pending: 0, noData: true },
  'Sht R4': { done: 0, pending: 0, noData: true },
  'Sht R5': { done: 0, pending: 0, noData: true },
  'Tik R1': { done: 15, pending: 0 },
  'Tik R2': { done: 15, pending: 3 },
  'Tik R3': { done: 9, pending: 2 }
};

export const HEATMAP_DATA = [
  { ring: 'Biji R1', gr: 'done', cw: 'done', splicing: 'done', distribution: 'done' },
  { ring: 'Biji R2', gr: 'mixed', cw: 'done', splicing: 'mixed', distribution: 'mixed' },
  { ring: 'SMR R1', gr: 'done', cw: 'done', splicing: 'done', distribution: 'mixed' },
  { ring: 'SMR R2', gr: 'done', cw: 'done', splicing: 'nodata', distribution: 'mixed' },
  { ring: 'SMR R3', gr: 'done', cw: 'inprogress', splicing: 'nodata', distribution: 'nodata' },
  { ring: 'Sht R1', gr: 'mixed', cw: 'done', splicing: 'mixed', distribution: 'mixed' },
  { ring: 'Sht R2', gr: 'done', cw: 'done', splicing: 'nodata', distribution: 'mixed' },
  { ring: 'Sht R3', gr: 'pending', cw: 'pending', splicing: 'nodata', distribution: 'nodata' },
  { ring: 'Sht R4', gr: 'pending', cw: 'pending', splicing: 'nodata', distribution: 'nodata' },
  { ring: 'Sht R5', gr: 'pending', cw: 'pending', splicing: 'nodata', distribution: 'nodata' },
  { ring: 'Tik R1', gr: 'done', cw: 'done', splicing: 'done', distribution: 'done' },
  { ring: 'Tik R2', gr: 'mixed', cw: 'done', splicing: 'mixed', distribution: 'mixed' },
  { ring: 'Tik R3', gr: 'mixed', cw: 'pending', splicing: 'mixed', distribution: 'mixed' }
];
