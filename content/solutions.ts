export type Solution = { slug: string; name: string; problem: string; does: string; why: string; example: string; weeks: number };
export const solutions: Solution[] = [
  {
    "slug": "inquiry-tracker",
    "name": "Inquiry tracker and follow-up",
    "problem": "Families call in the evening, reach voicemail, and wait. In one study of 150 communities, only 3% replied within 30 minutes.",
    "does": "Every call, web form and referral-agency lead lands in one list. Missed callers get a friendly text back. Your sales lead gets reminders, and families can book a tour online.",
    "why": "The community that answers first usually gets the tour. At Florida's median rate, one move-in is worth about $48,000 a year.",
    "example": "A daughter calls at 6:40 p.m. on a Saturday. She gets a friendly text within a minute and books a Monday 10 a.m. tour, and the sales lead is reminded Monday morning.",
    "weeks": 4
  },
  {
    "slug": "website",
    "name": "Senior-friendly website",
    "problem": "Small text, hard-to-tap phone numbers and confusing menus send families to placement agencies instead.",
    "does": "Large type, strong contrast, a tap-to-call number on every page, clear pricing and care pages, and online tour booking.",
    "why": "Placement agencies often charge 85–100% of the first month for each move-in. Every family who finds you directly avoids that fee.",
    "example": "A son searching at 11 p.m. finds clear pricing, taps to call and books a tour directly, so no referral fee is owed.",
    "weeks": 4
  },
  {
    "slug": "staffing-callouts",
    "name": "Staffing callouts and shift cover",
    "problem": "When a caregiver calls out, someone works down a phone list, often the director, before dawn.",
    "does": "One text goes to staff who opted in for that role. The first \"yes\" gets the shift, the manager confirms, and everything is logged.",
    "why": "Shifts get covered faster and managers get their mornings back. Example: a 5:10 a.m. callout is covered by text in minutes.",
    "example": "A caregiver calls out at 5:10 a.m. One text goes to opted-in staff with that role, the first “yes” takes the shift, and the director gets a confirmation.",
    "weeks": 3
  },
  {
    "slug": "family-updates",
    "name": "Family updates",
    "problem": "Families hear news late and in pieces, and your front desk fields the same questions all day.",
    "does": "A monthly newsletter, opt-in text alerts for community news, and a private page with the calendar, menus and photos.",
    "why": "Families who hear from you first trust you more, and they recommend you. Example: one hurricane-prep text reaches every family. No health details are ever shared.",
    "example": "One hurricane-prep text reaches every opted-in family and points to the private page. No health details.",
    "weeks": 3
  },
  {
    "slug": "compliance-tracker",
    "name": "Staff compliance tracker",
    "problem": "Training hours, background screening dates and license renewals live in binders, so lapses surface right before an inspection.",
    "does": "One tracker for staff due dates, with reminders 60, 30 and 7 days out, plus an inspection-prep checklist. Staff records only.",
    "why": "You stay ready for a survey all year, not just the week before. It's a reminder solution, not a guarantee of compliance.",
    "example": "30 days before a certificate expires, the director and the caregiver both get a reminder. A reminder solution, not a guarantee of compliance.",
    "weeks": 3
  },
  {
    "slug": "owner-dashboard",
    "name": "Owner dashboard",
    "problem": "Occupancy, private-pay balances and the tour pipeline sit in different places, so problems show up late.",
    "does": "One page, refreshed weekly: occupancy by care level, move-ins and move-outs, balances past due, and this week's tours.",
    "why": "You spot a slow month of tours or a growing balance early. Example: one Monday-morning email you can read on your phone.",
    "example": "Every Monday at 7 a.m., one email shows occupancy by care level, balances past 60 days and this week’s tours.",
    "weeks": 4
  }
];
