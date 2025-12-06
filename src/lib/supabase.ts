import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://stbobnxwzbrzfkfpgxkz.supabase.co';
const supabaseKey = 'sb_publishable_rO0q36QQ-U6HZMq1mhqqNw_92c6mUyG';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };