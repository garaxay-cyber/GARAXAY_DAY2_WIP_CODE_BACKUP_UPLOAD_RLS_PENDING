# KNOWN ERRORS AND FIXES - GARAXAY Operating Platform

## Day 1 Errors (all fixed)

### E1: Missing Supabase environment variables
- **Error**: `Uncaught Error: Missing Supabase environment variables`
- **Cause**: Imported repo had old Supabase URL from previous Bolt account
- **Fix**: Updated `.env` with current project's `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### E2: Missing lead_attachments table
- **Error**: Table did not exist after initial migration
- **Cause**: Migration file existed but was not applied to the new database
- **Fix**: Applied `create_lead_attachments` migration

### E3: Missing internal_notes column on leads
- **Error**: Column did not exist
- **Cause**: Migration file existed but was not applied
- **Fix**: Applied `add_lead_internal_notes` migration

### E4: Missing lead-attachments storage bucket
- **Error**: Storage bucket did not exist
- **Cause**: Bucket creation migration was not applied
- **Fix**: Applied `create_lead_attachments_storage_bucket` migration

## Day 2 Errors (all fixed)

### E5: Storage upload RLS - anon INSERT blocked
- **Error**: `new row violates row-level security policy` when uploading to lead-attachments bucket
- **Cause**: Original INSERT policy on `storage.objects` only checked `bucket_id = 'lead-attachments'` without path restriction. Supabase Storage internally validates the `name` column during INSERT.
- **Fix**: Recreated INSERT policy with `name LIKE 'leads/%'` path restriction matching the actual upload path `leads/{leadId}/{timestamp}-{random}.{ext}`

### E6: Storage upload RLS - authenticated INSERT blocked
- **Error**: `new row violates row-level security policy` when logged-in user uploads to lead-attachments bucket
- **Cause**: Only anon had INSERT policy on `storage.objects`. When a logged-in user uses `/custom-order`, they are authenticated, not anon. No INSERT policy existed for authenticated role.
- **Fix**: Added INSERT policy for authenticated users: `bucket_id = 'lead-attachments' AND name LIKE 'leads/%'`

### E7: Order detail too sparse
- **Error**: Order detail drawer showed minimal information
- **Cause**: Initial Day 2 implementation only showed basic order info
- **Fix**: Added comprehensive order detail with: order info section, customer info, financial summary (total/deposit/remaining), source links, priority/status editing, and full order items display with fulfillment_type badges

### E8: Cannot add multiple order items
- **Error**: Adding multiple items to one order failed
- **Cause**: Multiple issues: (1) `item_description` field was being set from `note` instead of `item_description` during edit, (2) form did not include new columns causing silent failures, (3) state management did not properly reload after each insert
- **Fix**: Rewrote order items form with all new fields, fixed `item_description` mapping, proper state reload after each CRUD operation, error display for failed operations

### E9: Missing columns on orders and order_items
- **Error**: Tables lacked columns needed for comprehensive order management
- **Cause**: Initial schema only had basic columns
- **Fix**: Added columns via migration: `orders` (priority, sales_channel, deposit_amount, updated_at), `order_items` (item_description, design_required, production_required, custom_requirements, packaging_requirements, delivery_requirements, status)

## Key Lessons

1. **Supabase Storage RLS requires policies for BOTH anon AND authenticated roles** - they are separate roles
2. **Storage INSERT policies must match the actual upload path** - use `name LIKE 'leads/%'` not just `bucket_id`
3. **Always display errors in UI** - silent failures make debugging impossible
4. **Reload detail after each CRUD operation** - stale state causes confusion
5. **fulfillment_type is internal only** - never expose to public form
