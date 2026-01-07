import { createClient } from '@supabase/supabase-js'

// Substitua com os dados que estão no seu painel do Supabase (Settings > API)
const supabaseUrl = 'https://fxpkoixtlhvexyivvxsp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ4cGtvaXh0bGh2ZXh5aXZ2eHNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3OTUzODcsImV4cCI6MjA4MzM3MTM4N30.i1HJhmY12ZtNKW3ZIf7vV05R1cS4N0nEAbRcf9HO8FI'

export const supabase = createClient(supabaseUrl, supabaseKey)