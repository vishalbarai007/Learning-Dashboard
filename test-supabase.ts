import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Helper function to debug the Supabase connection
async function debugSupabaseConnection() {
  console.log("🔍 Starting Supabase Debugger...\n");

  // 1. Check if .env.local exists
  const envLocalPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envLocalPath)) {
    console.error("❌ ERROR: '.env.local' file NOT FOUND in the project root.");
    console.log("👉 How to fix: Copy '.env.example' to '.env.local' and add your Supabase URL and Anon Key.\n");
    return;
  }

  console.log("✅ '.env.local' file found. Loading variables...");
  dotenv.config({ path: '.env.local' });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // 2. Validate variables
  if (!url || !url.startsWith('https://')) {
    console.error("❌ ERROR: NEXT_PUBLIC_SUPABASE_URL is missing or invalid.");
    console.log(`Current value: "${url}"\n`);
    return;
  }

  if (!key) {
    console.error("❌ ERROR: NEXT_PUBLIC_SUPABASE_ANON_KEY is missing.");
    return;
  }

  console.log(`✅ Environment variables loaded.`);
  console.log(`URL: ${url}`);
  console.log(`Key: [HIDDEN for security]`);
  
  // 3. Test Connection and Fetch Table
  console.log("\n🔄 Attempting to connect to Supabase and fetch the 'courses' table...");
  const supabase = createClient(url, key);

  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error("❌ ERROR: Failed to fetch data from Supabase.");
    console.error("Details:", error.message);
    console.log("\n👉 Possible reasons:");
    console.log("1. The 'courses' table does not exist. (Did you run the SQL script?)");
    console.log("2. Row Level Security (RLS) is blocking the request. (Did you enable the public read policy?)");
    console.log("3. The Anon Key or URL is incorrect.");
    return;
  }

  console.log("✅ SUCCESS: Successfully fetched data!\n");
  console.log("📊 COURSES TABLE DATA:");
  console.table(data);
}

debugSupabaseConnection();
