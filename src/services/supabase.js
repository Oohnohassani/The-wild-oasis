import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://elkzovjjgtcrrmjyytyi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsa3pvdmpqZ3RjcnJtanl5dHlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwODIyNzQsImV4cCI6MjA5ODY1ODI3NH0.MYHXs8ZuKAODCHmFS3xMjKdj8Cvt7k9koqgoJRUQ1gg";

// Create a single supabase client for interacting with your database
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
