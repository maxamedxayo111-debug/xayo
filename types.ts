
export enum AppView {
  OVERVIEW = 'guudmar',
  ANALYTICS = 'falanqayn',
  EMPLOYEES = 'shaqaalaha',
  ID_ENTRY = 'diiwaangelin',
  PRINTING = 'daabacaad',
  REPORTS = 'warbixin'
}

export type Status = 'Firfircoon' | 'Socda' | 'La Daabacay' | 'Sugaya' | 'Dib-u-eegis';

export interface Employee {
  id: string;
  name: string;
  idNumber: string;
  department: string;
  status: Status;
  avatar: string;
  cardColor: string;
  role: string;
  joinDate: string;
}

export interface StatData {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  icon: string;
  color: string;
}
