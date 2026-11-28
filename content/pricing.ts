export type Price = { setup: number; monthly: number };
export const planningPrice = 950;
export const prices: Record<string, Price> = {
  'inquiry-tracker': { setup: 4500, monthly: 400 },
  website: { setup: 5500, monthly: 250 },
  'staffing-callouts': { setup: 3000, monthly: 250 },
  'family-updates': { setup: 3000, monthly: 200 },
  'compliance-tracker': { setup: 2500, monthly: 150 },
  'owner-dashboard': { setup: 4500, monthly: 300 },
};
export const bundles = [
  { name: 'A. Website + Inquiry Core', includes: 'Senior-friendly website and inquiry tracker', setup: 7500, monthly: 600 },
  { name: 'B. Core + Staffing', includes: 'Bundle A plus staffing callouts', setup: 10000, monthly: 800 },
  { name: 'C. Owner’s Full View', includes: 'Bundle B plus owner dashboard and compliance tracker', setup: 15000, monthly: 1100 },
  { name: 'Add-on', includes: 'Family updates, added to any bundle', setup: 2000, monthly: 150 },
];
export const extraCommunity = { setupPercent: 35, monthlyPercent: 60 };
export const money = (value: number) => '$' + value.toLocaleString('en-US');
export const planningCredit = `The full ${money(planningPrice)} is credited toward any build or bundle signed within 30 days of receiving your software plan.`;
