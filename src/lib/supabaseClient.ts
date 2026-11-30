import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cbxtpaxexbubptzbnils.supabase.co'

const supabasePublishableKey = 'sb_publishable_b80WeWjRjAXZYNZnYG0swQ_RzErZO1c'

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
)