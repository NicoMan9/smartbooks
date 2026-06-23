-- ============================================================
-- SmartBooks Ideas - Supabase Schema
-- ============================================================

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT DEFAULT '',
  plan TEXT NOT NULL DEFAULT 'base' CHECK (plan IN ('base', 'creator', 'studio')),
  onboarding_completed BOOLEAN DEFAULT FALSE,
  preferred_categories TEXT[] DEFAULT '{}',
  goal TEXT DEFAULT '',
  level TEXT DEFAULT '',
  available_time TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ideas table
CREATE TABLE ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  ideal_audience TEXT NOT NULL,
  short_reason TEXT NOT NULL,
  full_reason TEXT NOT NULL,
  why_it_could_work TEXT NOT NULL,
  risks TEXT NOT NULL,
  how_to_improve TEXT NOT NULL,
  potential TEXT NOT NULL CHECK (potential IN ('high', 'medium', 'low')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'advanced')),
  feasibility_score INTEGER NOT NULL CHECK (feasibility_score >= 0 AND feasibility_score <= 100),
  audience_score INTEGER NOT NULL CHECK (audience_score >= 1 AND audience_score <= 5),
  problem_score INTEGER NOT NULL CHECK (problem_score >= 1 AND problem_score <= 5),
  creation_score INTEGER NOT NULL CHECK (creation_score >= 1 AND creation_score <= 5),
  differentiation_score INTEGER NOT NULL CHECK (differentiation_score >= 1 AND differentiation_score <= 5),
  series_score INTEGER NOT NULL CHECK (series_score >= 1 AND series_score <= 5),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved ideas table
CREATE TABLE saved_ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  idea_id UUID NOT NULL REFERENCES ideas(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'saved' CHECK (status IN ('saved', 'to_evaluate', 'project_created', 'writing', 'ready_to_publish', 'published')),
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, idea_id)
);

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  idea_id UUID NOT NULL REFERENCES ideas(id),
  title TEXT NOT NULL,
  ideal_audience TEXT DEFAULT '',
  promise TEXT DEFAULT '',
  structure TEXT DEFAULT '',
  page_by_page_outline TEXT DEFAULT '',
  writing_style TEXT DEFAULT '',
  cover_ideas TEXT DEFAULT '',
  alternative_titles TEXT[] DEFAULT '{}',
  differentiation_strategy TEXT DEFAULT '',
  risks TEXT DEFAULT '',
  series_ideas TEXT DEFAULT '',
  amazon_description TEXT DEFAULT '',
  keywords TEXT[] DEFAULT '{}',
  image_prompts TEXT[] DEFAULT '{}',
  action_plan TEXT DEFAULT '',
  next_step TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'in_progress', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage limits table
CREATE TABLE usage_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  ideas_viewed_count INTEGER DEFAULT 0,
  month TEXT NOT NULL DEFAULT TO_CHAR(CURRENT_DATE, 'YYYY-MM'),
  projects_created_count INTEGER DEFAULT 0,
  UNIQUE(user_id, date)
);

-- ============================================================
-- Indexes on foreign keys
-- ============================================================

CREATE INDEX idx_saved_ideas_user_id ON saved_ideas(user_id);
CREATE INDEX idx_saved_ideas_idea_id ON saved_ideas(idea_id);
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_idea_id ON projects(idea_id);
CREATE INDEX idx_usage_limits_user_id ON usage_limits(user_id);
CREATE INDEX idx_usage_limits_date ON usage_limits(date);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_limits ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own profile
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Ideas: anyone authenticated can read
CREATE POLICY "Authenticated users can read ideas"
  ON ideas FOR SELECT
  TO authenticated
  USING (true);

-- Saved ideas: users can CRUD their own
CREATE POLICY "Users can read own saved ideas"
  ON saved_ideas FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved ideas"
  ON saved_ideas FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own saved ideas"
  ON saved_ideas FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved ideas"
  ON saved_ideas FOR DELETE
  USING (auth.uid() = user_id);

-- Projects: users can CRUD their own
CREATE POLICY "Users can read own projects"
  ON projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own projects"
  ON projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  USING (auth.uid() = user_id);

-- Usage limits: users can read/update their own
CREATE POLICY "Users can read own usage limits"
  ON usage_limits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own usage limits"
  ON usage_limits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own usage limits"
  ON usage_limits FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================
-- Trigger: create profile on new user signup
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, COALESCE(new.raw_user_meta_data->>'full_name', ''));
  INSERT INTO public.usage_limits (user_id)
  VALUES (new.id);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
