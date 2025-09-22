import { loadCSVToSupabase } from './etl';

export function transformCareLogData(row: any) {
  return {
    franchisor_id: row.franchisor_id,
    agency_id: row.agency_id,
    carelog_id: row.carelog_id,
    caregiver_id: row.caregiver_id,
    parent_id: row.parent_id || null,
    start_datetime: row.start_datetime || null,
    end_datetime: row.end_datetime || null,
    clock_in_actual_datetime: row.clock_in_actual_datetime || null,
    clock_out_actual_datetime: row.clock_out_actual_datetime || null,
    clock_in_method: parseInt(row.clock_in_method) || null,
    clock_out_method: parseInt(row.clock_out_method) || null,
    status: parseInt(row.status) || null,
    split: row.split === 'True',
    documentation: row.documentation || null,
    general_comment_char_count: parseInt(row.general_comment_char_count) || 0
  };
}

export async function loadCareLogs() {
  return loadCSVToSupabase(
    'carelog_data_20250415_sanitized.csv',
    'care_logs',
    transformCareLogData
  );
}