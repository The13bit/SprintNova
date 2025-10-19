-- Create a table to store descriptions and image URLs
-- This table is useful for storing content like blog posts, gallery items, etc.

CREATE TABLE IF NOT EXISTS content (
  id BIGSERIAL PRIMARY KEY,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Add indexes for better query performance
CREATE INDEX idx_content_created_at ON content(created_at);
CREATE INDEX idx_content_updated_at ON content(updated_at);

-- Enable Row Level Security (RLS)
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (modify as needed)
CREATE POLICY "Enable read access for all users" ON content
  FOR SELECT USING (true);

-- If you want only authenticated users to insert/update/delete
CREATE POLICY "Enable insert for authenticated users only" ON content
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON content
  FOR UPDATE USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only" ON content
  FOR DELETE USING (auth.role() = 'authenticated');

-- Optional: Add a trigger to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_content_updated_at
  BEFORE UPDATE ON content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
