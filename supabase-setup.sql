-- ============================================
-- 💖 Run this in Supabase SQL Editor 💜
-- Go to: your project → SQL Editor → New Query
-- ============================================

-- 1. Create the memories table
CREATE TABLE IF NOT EXISTS memories (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id TEXT NOT NULL,
    photo TEXT NOT NULL,
    caption TEXT NOT NULL,
    note TEXT DEFAULT '',
    date TEXT DEFAULT '',
    mood TEXT DEFAULT 'happy',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- 3. Allow users to see only their own memories
CREATE POLICY "Users can view own memories"
    ON memories FOR SELECT
    USING (auth.uid()::text = user_id);

-- 4. Allow authenticated users to insert their own memories
CREATE POLICY "Users can insert own memories"
    ON memories FOR INSERT
    WITH CHECK (auth.uid()::text = user_id);

-- 5. Allow users to delete their own memories
CREATE POLICY "Users can delete own memories"
    ON memories FOR DELETE
    USING (auth.uid()::text = user_id);

-- 6. Enable realtime (optional - for live updates)
ALTER PUBLICATION supabase_realtime ADD TABLE memories;
