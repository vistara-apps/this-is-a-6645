-- Create users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  subscription TEXT DEFAULT 'free',
  stripe_customer_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create sites table
CREATE TABLE IF NOT EXISTS sites (
  site_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  subdomain TEXT NOT NULL UNIQUE,
  custom_domain TEXT,
  template_id TEXT NOT NULL,
  theme_settings JSONB DEFAULT '{}',
  content_data JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create anime_entries table
CREATE TABLE IF NOT EXISTS anime_entries (
  anime_entry_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  site_id UUID NOT NULL REFERENCES sites(site_id) ON DELETE CASCADE,
  external_id TEXT,
  title TEXT NOT NULL,
  description TEXT,
  poster_url TEXT,
  genres JSONB DEFAULT '[]',
  release_date TEXT,
  status TEXT,
  episodes INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_favorites table
CREATE TABLE IF NOT EXISTS user_favorites (
  favorite_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  anime_entry_id UUID NOT NULL REFERENCES anime_entries(anime_entry_id) ON DELETE CASCADE,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, anime_entry_id)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  comment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  anime_entry_id UUID NOT NULL REFERENCES anime_entries(anime_entry_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create RLS policies

-- Users table policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own data" 
  ON users FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own data" 
  ON users FOR UPDATE 
  USING (auth.uid() = user_id);

-- Sites table policies
ALTER TABLE sites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own sites" 
  ON sites FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sites" 
  ON sites FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sites" 
  ON sites FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own sites" 
  ON sites FOR DELETE 
  USING (auth.uid() = user_id);

-- Anime entries table policies
ALTER TABLE anime_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view anime entries for their sites" 
  ON anime_entries FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM sites 
    WHERE sites.site_id = anime_entries.site_id 
    AND sites.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert anime entries for their sites" 
  ON anime_entries FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM sites 
    WHERE sites.site_id = anime_entries.site_id 
    AND sites.user_id = auth.uid()
  ));

CREATE POLICY "Users can update anime entries for their sites" 
  ON anime_entries FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM sites 
    WHERE sites.site_id = anime_entries.site_id 
    AND sites.user_id = auth.uid()
  ));

CREATE POLICY "Users can delete anime entries for their sites" 
  ON anime_entries FOR DELETE 
  USING (EXISTS (
    SELECT 1 FROM sites 
    WHERE sites.site_id = anime_entries.site_id 
    AND sites.user_id = auth.uid()
  ));

-- User favorites table policies
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own favorites" 
  ON user_favorites FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own favorites" 
  ON user_favorites FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own favorites" 
  ON user_favorites FOR DELETE 
  USING (auth.uid() = user_id);

-- Comments table policies
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view comments" 
  ON comments FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert their own comments" 
  ON comments FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" 
  ON comments FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments" 
  ON comments FOR DELETE 
  USING (auth.uid() = user_id);

-- Create functions and triggers

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for users table
CREATE TRIGGER update_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Trigger for sites table
CREATE TRIGGER update_sites_updated_at
BEFORE UPDATE ON sites
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Trigger for anime_entries table
CREATE TRIGGER update_anime_entries_updated_at
BEFORE UPDATE ON anime_entries
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for performance

-- Index for site lookups by subdomain
CREATE INDEX idx_sites_subdomain ON sites(subdomain);

-- Index for anime entries by site
CREATE INDEX idx_anime_entries_site_id ON anime_entries(site_id);

-- Index for user favorites
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_user_favorites_anime_entry_id ON user_favorites(anime_entry_id);

-- Index for comments
CREATE INDEX idx_comments_anime_entry_id ON comments(anime_entry_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);

