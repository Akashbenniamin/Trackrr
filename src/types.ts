export type WorkspaceRole = 'owner' | 'manager' | 'viewer';

export type WorkspaceType = 'freelance' | 'batchflow';

export interface Workspace {
  id: string;
  user_id?: string;
  name: string;
  color: string;
  type?: WorkspaceType;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  user_email: string;
  role: WorkspaceRole;
  created_at: string;
}

export interface WorkspaceInvite {
  id: string;
  workspace_id: string;
  workspace_name: string;
  invited_by_user_id: string;
  invited_by_email: string;
  invitee_email: string;
  role: 'manager' | 'viewer';
  status: 'pending' | 'accepted' | 'declined';
  created_at: string;
}

export interface Client {
  id: string;
  workspace_id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  color: string;
  payment_type: 'per_video' | 'monthly';
  monthly_salary: number;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  workspace_id: string;
  client_id: string | null;
  title: string;
  description: string;
  status?: 'Completed' | string;
  videos: number;
  price: number;
  pricing_type: 'total' | 'per_video';
  received_date: string;
  completed_date: string | null;
  deadline: string | null;
  tags: string[];
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface SalaryRate {
  id: string;
  client_id: string;
  workspace_id: string;
  amount: number;
  effective_from: string;
  created_at: string;
}

export interface Discount {
  id: string;
  client_id: string;
  workspace_id: string;
  amount: number;
  note: string;
  date: string;
  payment_for_months: string[];
  created_at: string;
}

export interface Payment {
  id: string;
  client_id: string;
  workspace_id: string;
  amount: number;
  method: string;
  note: string;
  date: string;
  payment_for_months: string[];
  created_at: string;
}

// BatchFlow Types
export interface BatchflowClient {
  id: string;
  workspace_id: string;
  user_id?: string;
  name: string;
  color: string;
  instagram_id?: string;
  archived: number;
  created_at: string;
  updated_at?: string;
}

export interface BatchflowBatch {
  id: string;
  workspace_id: string;
  user_id?: string;
  client_id: string;
  name: string;
  shoot_date: string;
  script?: string;
  archived: number;
  created_at: string;
  updated_at?: string;
}

export type BatchflowVideoStatus = 'Pending' | 'Edited' | 'Posted';

export interface BatchflowVideo {
  id: string;
  workspace_id: string;
  user_id?: string;
  batch_id: string;
  name: string;
  script_number: number;
  description?: string | null;
  status: BatchflowVideoStatus;
  waiting_date?: string | null;
  edited_date?: string | null;
  posted_date?: string | null;
  video_url?: string | null;
  views?: string | number | null;
  likes?: string | number | null;
  created_at: string;
  updated_at?: string;
}

export type ThemeStyle = 'default' | 'soft' | 'dark' | 'smooth' | 'light' | 'warm-light' | 'cool-light' | 'frosted-glass';

export interface AppSettings {
  id: number;
  active_workspace_id: string | null;
  currency: 'INR' | 'USD';
  theme_color: string;
  theme_style?: ThemeStyle;
  show_completed: boolean;
  meta_app_id?: string;
  meta_client_token?: string;
  meta_user_token?: string;
  meta_ig_user_id?: string;
}

export type ViewName =
  | 'dashboard'
  | 'tasks'
  | 'analytics'
  | 'clients'
  | 'bills'
  | 'settings'
  | 'batches'
  | 'search'
  | 'archive';

export const PAYMENT_METHODS = ['Cash', 'UPI', 'Bank Transfer', 'Card', 'PayPal', 'Other'] as const;

export const CLIENT_COLORS = [
  '#818CF8', '#34D399', '#F59E0B', '#F87171',
  '#A78BFA', '#60A5FA', '#FB7185', '#4ADE80',
  '#06B6D4', '#EC4899', '#F97316', '#84CC16',
];

export interface ClientGradient {
  name: string;
  value: string;
  primary: string;
}

export const CLIENT_GRADIENTS: ClientGradient[] = [
  { name: 'Sunset Glow', value: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)', primary: '#FF6B6B' },
  { name: 'Neon Violet', value: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)', primary: '#8B5CF6' },
  { name: 'Ocean Breeze', value: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)', primary: '#06B6D4' },
  { name: 'Cyber Emerald', value: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)', primary: '#10B981' },
  { name: 'Royal Indigo', value: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)', primary: '#6366F1' },
  { name: 'Cosmic Fire', value: 'linear-gradient(135deg, #F97316 0%, #EF4444 100%)', primary: '#F97316' },
  { name: 'Northern Lights', value: 'linear-gradient(135deg, #34D399 0%, #60A5FA 100%)', primary: '#34D399' },
  { name: 'Deep Amethyst', value: 'linear-gradient(135deg, #7C3AED 0%, #C084FC 100%)', primary: '#7C3AED' },
];

export function isGradient(color?: string | null): boolean {
  return typeof color === 'string' && color.includes('gradient');
}

export function getClientPrimaryColor(color?: string | null): string {
  if (!color) return '#818CF8';
  if (!color.includes('gradient')) {
    const match = color.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})/);
    return match ? match[0] : (color.startsWith('#') ? color : '#818CF8');
  }
  const foundGrad = CLIENT_GRADIENTS.find(g => g.value === color);
  if (foundGrad) return foundGrad.primary;
  const match = color.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})/);
  return match ? match[0] : '#818CF8';
}


export function calcTaskRevenue(task: Task, client?: Client | null): number {
  if (client?.payment_type === 'monthly') return 0;
  return task.price ?? 0;
}

/**
 * Per-task revenue for monthly clients:
 * Divides the total monthly salary across the effective working days in that month:
 *   effectiveDays = daysInMonth - missedPastDays
 * where missedPastDays are days strictly before today (or all days without tasks in past months)
 * that have 0 tasks for this client. That way, any missed day's retainer balance is
 * automatically redistributed across the remaining/active days, and adding a task to a
 * previously missed day later immediately re-includes that day.
 */
export function calcTaskRevenueFull(
  task: Task,
  client: Client | undefined | null,
  rates: SalaryRate[],
  allTasks: Task[],
): number {
  if (!client || client.payment_type !== 'monthly') return calcTaskRevenue(task, client);
  const taskDate = task.completed_date ?? task.received_date;
  if (!taskDate) return 0;

  const monthStr = taskDate.slice(0, 7);
  const dayStr = taskDate.slice(0, 10);
  const [yr, mo] = monthStr.split('-').map(Number);
  const salary = getSalaryForMonth(rates, client.id, new Date(yr, mo - 1, 1), client);
  if (salary <= 0) return 0;

  // Number of days in that month (e.g. 30 for Nov, 31 for Dec)
  const daysInMonth = new Date(yr, mo, 0).getDate();
  if (daysInMonth <= 0) return 0;

  // Collect all tasks for this client in the same month
  const clientMonthTasks = allTasks.filter(t =>
    t.client_id === client.id &&
    (t.completed_date ?? t.received_date)?.slice(0, 7) === monthStr
  );

  const activeDayNumbers = new Set(
    clientMonthTasks
      .map(t => Number((t.completed_date ?? t.received_date)!.slice(8, 10)))
      .filter(n => !isNaN(n) && n >= 1 && n <= daysInMonth)
  );

  const now = new Date();
  const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  let effectiveDays = daysInMonth;
  if (monthStr < currentMonthStr) {
    // Completed past month: distribute full monthly salary across active days
    effectiveDays = Math.max(1, activeDayNumbers.size);
  } else if (monthStr === currentMonthStr) {
    // Active ongoing month: exclude past days (1 .. yesterday) that have 0 entries
    const yesterday = Math.min(daysInMonth, now.getDate() - 1);
    let missedPastDays = 0;
    for (let d = 1; d <= yesterday; d++) {
      if (!activeDayNumbers.has(d)) missedPastDays++;
    }
    effectiveDays = Math.max(1, daysInMonth - missedPastDays);
  }

  const dailySalary = salary / effectiveDays;

  // Find all tasks for this client on the same day (YYYY-MM-DD)
  const tasksOnDay = clientMonthTasks.filter(t =>
    (t.completed_date ?? t.received_date)?.slice(0, 10) === dayStr
  );

  const totalVideosOnDay = tasksOnDay.reduce((sum, t) => sum + Math.max(1, t.videos || 1), 0) || Math.max(1, task.videos || 1);
  const taskVideos = Math.max(1, task.videos || 1);

  return Math.round(((dailySalary / totalVideosOnDay) * taskVideos) * 100) / 100;
}

export function getSalaryForMonth(
  rates: SalaryRate[],
  clientId: string,
  monthDate: Date,
  client?: Client | null,
): number {
  const monthStr = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;

  // 1. Check if an exact rate is set for this specific month
  const exact = rates.find(r => r.client_id === clientId && r.effective_from.slice(0, 7) === monthStr);
  if (exact) return exact.amount;

  // 2. Otherwise look for latest rate effective on or before this month
  const clientRates = rates
    .filter(r => r.client_id === clientId)
    .sort((a, b) => a.effective_from.localeCompare(b.effective_from));
  let salary = 0;
  for (const r of clientRates) {
    if (r.effective_from.slice(0, 7) <= monthStr) salary = r.amount;
  }

  // 3. Fallback to client.monthly_salary if rates are empty or zero
  if (salary <= 0 && client && (client.monthly_salary ?? 0) > 0) {
    salary = client.monthly_salary;
  }

  return salary;
}

export function calcMonthlyRevenue(
  clientId: string,
  rates: SalaryRate[],
  completedDates: string[],
  client?: Client | null,
): number {
  const months = new Set(completedDates.map(d => d.slice(0, 7)));
  let total = 0;
  months.forEach(m => {
    const [yr, mo] = m.split('-').map(Number);
    total += getSalaryForMonth(rates, clientId, new Date(yr, mo - 1, 1), client);
  });
  return total;
}

export function calcClientPaid(payments: Payment[], clientId: string): number {
  return payments
    .filter(p => p.client_id === clientId)
    .reduce((sum, p) => sum + (p.amount ?? 0), 0);
}

/**
 * Calculates total all-time earned, paid, discounts, and outstanding balance for a client.
 * Positive balance = client owes money (unpaid / outstanding).
 * Negative balance = overpaid / advance.
 * Zero = fully settled.
 */
export function calcClientOutstanding(
  clientId: string,
  client: Client | undefined | null,
  tasks: Task[],
  salaryRates: SalaryRate[],
  payments: Payment[],
  discounts: Discount[],
): { earned: number; paid: number; discounts: number; balance: number } {
  const allClientTasks = tasks.filter(t => t.client_id === clientId);
  let earned = 0;
  if (client?.payment_type === 'monthly') {
    const currentMonthStr = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
    const pastDates = allClientTasks
      .map(t => t.completed_date ?? t.received_date)
      .filter(Boolean)
      .filter(d => (d as string).slice(0, 7) < currentMonthStr) as string[];
    if (pastDates.length > 0) {
      earned += calcMonthlyRevenue(clientId, salaryRates, pastDates, client);
    }
    const currentTasks = allClientTasks.filter(t => {
      const d = t.completed_date ?? t.received_date;
      return d && d.slice(0, 7) === currentMonthStr;
    });
    currentTasks.forEach(t => {
      earned += calcTaskRevenueFull(t, client, salaryRates, tasks);
    });
  } else {
    allClientTasks.forEach(t => {
      earned += calcTaskRevenueFull(t, client, salaryRates, tasks);
    });
  }

  const paid = calcClientPaid(payments, clientId);
  const clientDiscounts = discounts
    .filter(d => d.client_id === clientId)
    .reduce((s, d) => s + (d.amount ?? 0), 0);

  const balance = Math.round((earned - paid - clientDiscounts) * 100) / 100;
  return { earned, paid, discounts: clientDiscounts, balance };
}

export function calcTotalOutstanding(
  clients: Client[],
  tasks: Task[],
  salaryRates: SalaryRate[],
  payments: Payment[],
  discounts: Discount[],
): number {
  return clients.reduce((sum, c) => {
    const { balance } = calcClientOutstanding(c.id, c, tasks, salaryRates, payments, discounts);
    return sum + balance;
  }, 0);
}

/**
 * Calculates earned, paid, discounts, and pending unpaid amount for a client in a specific month ('YYYY-MM').
 */
export function calcClientMonthPending(
  clientId: string,
  client: Client | undefined | null,
  monthStr: string,
  tasks: Task[],
  salaryRates: SalaryRate[],
  payments: Payment[],
  discounts: Discount[],
): { earned: number; paid: number; discounts: number; pending: number } {
  const clientTasks = tasks.filter(t => {
    if (t.client_id !== clientId) return false;
    const d = t.completed_date ?? t.received_date;
    return d && d.slice(0, 7) === monthStr;
  });

  const now = new Date();
  const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const isCurrentActiveMonth = monthStr === currentMonthStr;

  let earned = 0;
  if (client?.payment_type === 'monthly') {
    if (isCurrentActiveMonth) {
      clientTasks.forEach(t => {
        earned += calcTaskRevenueFull(t, client, salaryRates, tasks);
      });
    } else if (clientTasks.length > 0) {
      const [yr, mo] = monthStr.split('-').map(Number);
      earned = getSalaryForMonth(salaryRates, clientId, new Date(yr, mo - 1, 1), client);
    }
  } else {
    clientTasks.forEach(t => {
      earned += calcTaskRevenueFull(t, client, salaryRates, tasks);
    });
  }

  const clientPayments = payments.filter(p => p.client_id === clientId);
  const clientDiscounts = discounts.filter(d => d.client_id === clientId);

  const paid = clientPayments.reduce((s, p) => s + getItemAmountForMonth(p, monthStr), 0);
  const disc = clientDiscounts.reduce((s, d) => s + getItemAmountForMonth(d, monthStr), 0);

  const pending = Math.max(0, Math.round((earned - paid - disc) * 100) / 100);
  return { earned, paid, discounts: disc, pending };
}

export function formatCurrency(amount: number, currency: 'USD' | 'INR'): string {
  const isNeg = amount < -0.0001;
  const sign = isNeg ? '-' : '';
  const abs = Math.abs(amount).toFixed(0);
  return currency === 'INR' ? `${sign}₹${abs}` : `${sign}$${abs}`;
}

/**
 * Calculates the amount of a payment or discount allocated to a specific target month (YYYY-MM).
 * - If payment_for_months is set and non-empty, checks if targetMonth is included and divides
 *   the amount evenly across all designated months.
 * - Otherwise falls back to the calendar month of item.date (YYYY-MM).
 */
export function getItemAmountForMonth(
  item: { amount: number; date: string; payment_for_months?: string[] },
  targetMonth: string,
): number {
  if (item.payment_for_months && item.payment_for_months.length > 0) {
    if (item.payment_for_months.includes(targetMonth)) {
      return item.amount / item.payment_for_months.length;
    }
    return 0;
  }
  return item.date.slice(0, 7) === targetMonth ? item.amount : 0;
}

export function formatDate(ts: string | null | undefined): string {
  if (!ts) return 'N/A';
  // Parse YYYY-MM-DD explicitly to prevent UTC midnight rollover
  if (/^\d{4}-\d{2}-\d{2}$/.test(ts)) {
    const [y, m, d] = ts.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  const d = new Date(ts);
  if (isNaN(d.getTime())) return 'N/A';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Extracts a local YYYY-MM-DD string suitable for HTML <input type="date">
 * without UTC shifts.
 */
export function toDateInputValue(dateStr?: string | null): string {
  if (!dateStr) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export interface MonthlyRetainerScheduleItem {
  monthIndex: number;
  monthStr: string;   // 'YYYY-MM'
  label: string;      // 'Month 1 (Jul 2026)'
  monthName: string;  // 'Jul 2026'
  amount: number;
  rateId?: string;
  isExistingRate: boolean;
}

/**
 * Generates month-by-month retainer schedule for a client starting with Month 1
 * defined as the client's oldest task month (or creation month if no tasks yet).
 */
export function getClientMonthlyRetainerSchedule(
  client: Client,
  tasks: Task[],
  salaryRates: SalaryRate[],
  extraMonths: number = 0,
): MonthlyRetainerScheduleItem[] {
  // 1. Oldest task month is Month 1
  const clientTasks = tasks.filter(t => t.client_id === client.id);
  const taskDates = clientTasks
    .map(t => t.completed_date ?? t.received_date)
    .filter(Boolean) as string[];

  let startMonthStr: string;
  if (taskDates.length > 0) {
    const sorted = [...taskDates].sort();
    startMonthStr = sorted[0].slice(0, 7);
  } else if (client.created_at) {
    startMonthStr = client.created_at.slice(0, 7);
  } else {
    startMonthStr = new Date().toISOString().slice(0, 7);
  }

  // End month: latest task month or current month, whichever is later
  const now = new Date();
  const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  let endMonthStr = currentMonthStr;
  if (taskDates.length > 0) {
    const sorted = [...taskDates].sort();
    const latestTaskMonth = sorted[sorted.length - 1].slice(0, 7);
    if (latestTaskMonth > endMonthStr) {
      endMonthStr = latestTaskMonth;
    }
  }

  // Also include any months that already have a SalaryRate
  const clientRates = salaryRates.filter(r => r.client_id === client.id);
  for (const r of clientRates) {
    const rMonth = r.effective_from.slice(0, 7);
    if (rMonth > endMonthStr) {
      endMonthStr = rMonth;
    }
  }

  const items: MonthlyRetainerScheduleItem[] = [];
  const [startY, startM] = startMonthStr.split('-').map(Number);
  const [endY, endM] = endMonthStr.split('-').map(Number);

  let curDate = new Date(startY, startM - 1, 1);
  const targetEndDate = new Date(endY, endM - 1 + Math.max(0, extraMonths), 1);

  let idx = 1;
  while (curDate <= targetEndDate) {
    const y = curDate.getFullYear();
    const m = String(curDate.getMonth() + 1).padStart(2, '0');
    const ym = `${y}-${m}`;
    const monthName = curDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    // Exact matching rate row
    const exact = clientRates.find(r => r.effective_from.slice(0, 7) === ym);
    const effectiveSalary = getSalaryForMonth(salaryRates, client.id, curDate, client);

    items.push({
      monthIndex: idx,
      monthStr: ym,
      label: `Month ${idx} (${monthName})`,
      monthName,
      amount: exact ? exact.amount : effectiveSalary,
      rateId: exact?.id,
      isExistingRate: Boolean(exact),
    });

    idx++;
    curDate = new Date(curDate.getFullYear(), curDate.getMonth() + 1, 1);
  }

  return items;
}

