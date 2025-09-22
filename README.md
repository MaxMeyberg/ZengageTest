# Zengage ETL Pipeline

## Overview
ETL pipeline to load caregiver and care log data into Supabase PostgreSQL database.

## Files
- `src/etl.ts` - Reusable CSV to Supabase loader
- `src/caregivers.ts` - Caregiver data transformation  
- `src/care_logs.ts` - Care log data transformation
- `src/index.ts` - Main pipeline runner

## Data Issue Found: Duplicate Care Log IDs

### Problem
The CSV file `carelog_data_20250415_sanitized.csv` contains duplicate `carelog_id` values.

**How we found it:**
```bash
cut -d',' -f3 carelog_data_20250415_sanitized.csv | sort | uniq -d | head -5
# Results:
0003d1041e
000508ca1f  
0005ec2c96
```

### Why This Matters
- PostgreSQL requires unique primary keys
- ETL fails with "duplicate key" errors
- Data integrity issues

### Our Solution
Skip duplicate IDs, keep the first occurrence:

```typescript
const seenIds = new Set();
if (seenIds.has(cleanRow.carelog_id)) {
  console.log(`Skipping duplicate: ${cleanRow.carelog_id}`);
  return; // Skip this row
}
seenIds.add(cleanRow.carelog_id);
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
```

3. Run ETL:
```bash
npm run dev
```

## Database Schema

**Caregivers Table:**
- `caregiver_id` (Primary Key)
- Personal info, status, location data

**Care Logs Table:**  
- `carelog_id` (Primary Key)
- `caregiver_id` (Foreign Key)
- Visit timestamps, documentation

**Relationship:** One caregiver → Many care logs

## Data Stats
- Caregivers: ~1M records
- Care Logs: ~308K records  
- Duplicate rate: Found during processing
