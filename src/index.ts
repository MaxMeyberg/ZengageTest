import { loadCaregivers } from './caregivers';
import { loadCareLogs } from './care_logs';  // Updated import

async function main() {
  console.log('🚀 Starting ETL Pipeline...');
  
  try {
    //await loadCaregivers();
    await loadCareLogs();
    console.log('🎉 ETL Pipeline completed successfully!');
  } catch (error) {
    console.error('❌ ETL Pipeline failed:', error);
  }
}

main();