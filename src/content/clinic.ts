export const CLINIC_FACTS = [
  { value: '20 beds', label: 'in the current working plan' },
  { value: 'Outpatient', label: 'care and basic diagnostics' },
  { value: 'Triage', label: 'and stabilising before a transfer' },
  { value: 'Own access', label: 'planned for ambulances' },
] as const;

export const CLINIC_SERVICES = [
  { title: 'Outpatient consultations', text: 'General medicine, preventive check-ups and follow-up care.' },
  { title: 'Basic diagnostics', text: 'Blood work, basic imaging and routine screening, so common tests need fewer trips to the city.' },
  { title: 'Short-stay observation', text: 'A small ward for patients who need monitoring but not full hospital care.' },
  { title: 'Emergency triage', text: 'A bay to assess and stabilise patients, and to arrange a transfer to a larger hospital when needed.' },
  { title: 'Preventive health', text: 'Health camps, vaccination drives, maternal and child health support, and long-term condition care.' },
  { title: 'Community outreach', text: 'Health camps, health education and referral support in neighbouring villages.' },
] as const;
