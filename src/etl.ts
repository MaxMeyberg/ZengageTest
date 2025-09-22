import fs from 'fs';
import csv from 'csv-parser';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export async function loadCSVToSupabase(
  csvFilePath: string,
  tableName: string,
  dataTransformer: (row: any) => any
): Promise<void> {
  console.log(`📊 Loading ${tableName}...`);
  
  const data: any[] = [];
  const seenIds = new Set(); // Track unique IDs
  
  return new Promise((resolve, reject) => {
    fs.createReadStream(csvFilePath)
      .pipe(csv())
      .on('data', (row) => {
        const cleanRow = dataTransformer(row);
        
        // For care_logs, check for duplicate carelog_id
        if (tableName === 'care_logs') {
          if (seenIds.has(cleanRow.carelog_id)) {
            console.log(`Skipping duplicate carelog_id: ${cleanRow.carelog_id}`);
            return; // Skip this row
          }
          seenIds.add(cleanRow.carelog_id);
        }
        
        data.push(cleanRow);
      })
      .on('end', async () => {
        console.log(`Processing ${data.length} unique ${tableName}...`);
        
        const batchSize = 1000;
        for (let i = 0; i < data.length; i += batchSize) {
          const batch = data.slice(i, i + batchSize);
          
          const { error } = await supabase
            .from(tableName)
            .insert(batch);
            
          if (error) {
            console.error(`Error inserting ${tableName}:`, error);
          } else {
            console.log(`✅ ${tableName} batch ${Math.floor(i/batchSize) + 1} inserted`);
          }
        }
        
        console.log(`✅ ${tableName} loaded!`);
        resolve();
      })
      .on('error', reject);
  });
}