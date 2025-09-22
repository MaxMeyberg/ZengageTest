export interface CaregiverData {
  franchisor_id: string;
  agency_id: string;
  subdomain: string;
  profile_id: string;
  caregiver_id: string;
  external_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  gender: string;
  applicant: boolean;
  birthday_date: Date | null;
  onboarding_date: Date | null;
  location_name: string;
  locations_id: number;
  applicant_status: string;
  status: string;
}

export interface CareLogData {
  franchisor_id: string;
  agency_id: string;
  carelog_id: string;
  caregiver_id: string;
  parent_id: string;
  start_datetime: Date;
  end_datetime: Date;
  clock_in_actual_datetime: Date;
  clock_out_actual_datetime: Date;
  clock_in_method: number;
  clock_out_method: number;
  status: number;
  split: boolean;
  documentation: string;
  general_comment_char_count: number;
}
