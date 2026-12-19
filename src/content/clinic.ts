export const CLINIC_FACTS = [
  { value: '10 beds', label: 'in the first phase', color: '#B8E65A' },
  { value: '15 beds', label: 'after the planned expansion', color: '#FFC83D' },
  { value: '24 / 7', label: 'emergency triage', color: '#FF7A4D' },
  { value: 'Own road', label: 'and an independent ambulance bay', color: '#8FE0C0' },
] as const;

export const CLINIC_SERVICES = [
  { title: 'Outpatient consultations', text: 'General medicine, preventive check-ups and follow-up care. No referral needed for a first visit.' },
  { title: 'Basic diagnostics', text: 'Blood work, basic imaging and routine screening on site, so common tests do not need a trip to the city.' },
  { title: 'Short-stay observation', text: 'A small ward for patients who need monitoring but not full hospital care.' },
  { title: 'Emergency triage', text: 'A bay to assess and stabilise patients and arrange an ambulance to a larger hospital when needed.' },
  { title: 'Preventive health', text: 'Health camps, vaccination drives, maternal and child health support, and long-term condition care.' },
  { title: 'Community outreach', text: 'Regular health camps, health education and referral support in neighbouring villages.' },
] as const;
