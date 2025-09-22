import { loadCSVToSupabase } from './etl';

export function transformCaregiverData(row: any) {
  return {
    ...row,
    applicant: row.applicant === 'True',
    birthday_date: row.birthday_date || null,
    onboarding_date: row.onboarding_date || null,
    locations_id: parseInt(row.locations_id) || 0,
    external_id: row.external_id || null,
    gender: row.gender || null,
    location_name: row.location_name || null
  };
}

export async function loadCaregivers() {
  return loadCSVToSupabase(
    'caregiver_data_20250415_sanitized.csv',
    'caregivers',
    transformCaregiverData
  );
}
