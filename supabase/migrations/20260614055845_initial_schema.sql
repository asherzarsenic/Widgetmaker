-- Projects table (main theme projects)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  settings JSONB DEFAULT '{}'
);

-- Color schemes table
CREATE TABLE color_schemes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  colors JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Widgets table
CREATE TABLE widgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  position_x INTEGER DEFAULT 0,
  position_y INTEGER DEFAULT 0,
  width INTEGER DEFAULT 100,
  height INTEGER DEFAULT 100,
  properties JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Widget layers table
CREATE TABLE widget_layers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  widget_id UUID REFERENCES widgets(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  visible BOOLEAN DEFAULT true,
  locked BOOLEAN DEFAULT false,
  properties JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Assets table
CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  file_path TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Animations table
CREATE TABLE animations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  duration INTEGER DEFAULT 300,
  easing TEXT DEFAULT 'linear',
  keyframes JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Formulas table
CREATE TABLE formulas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  expression TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Icon mappings table
CREATE TABLE icon_mappings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  package_name TEXT NOT NULL,
  icon_asset_id UUID REFERENCES assets(id),
  label TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Layout breakpoints table
CREATE TABLE layout_breakpoints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  min_width INTEGER,
  max_width INTEGER,
  layout_config JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE color_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE widgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE widget_layers ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE animations ENABLE ROW LEVEL SECURITY;
ALTER TABLE formulas ENABLE ROW LEVEL SECURITY;
ALTER TABLE icon_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE layout_breakpoints ENABLE ROW LEVEL SECURITY;

-- RLS policies for projects
CREATE POLICY "select_projects" ON projects FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_projects" ON projects FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_projects" ON projects FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_projects" ON projects FOR DELETE TO authenticated USING (true);

-- RLS policies for color_schemes
CREATE POLICY "select_color_schemes" ON color_schemes FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_color_schemes" ON color_schemes FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_color_schemes" ON color_schemes FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_color_schemes" ON color_schemes FOR DELETE TO authenticated USING (true);

-- RLS policies for widgets
CREATE POLICY "select_widgets" ON widgets FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_widgets" ON widgets FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_widgets" ON widgets FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_widgets" ON widgets FOR DELETE TO authenticated USING (true);

-- RLS policies for widget_layers
CREATE POLICY "select_widget_layers" ON widget_layers FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_widget_layers" ON widget_layers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_widget_layers" ON widget_layers FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_widget_layers" ON widget_layers FOR DELETE TO authenticated USING (true);

-- RLS policies for assets
CREATE POLICY "select_assets" ON assets FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_assets" ON assets FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_assets" ON assets FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_assets" ON assets FOR DELETE TO authenticated USING (true);

-- RLS policies for animations
CREATE POLICY "select_animations" ON animations FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_animations" ON animations FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_animations" ON animations FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_animations" ON animations FOR DELETE TO authenticated USING (true);

-- RLS policies for formulas
CREATE POLICY "select_formulas" ON formulas FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_formulas" ON formulas FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_formulas" ON formulas FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_formulas" ON formulas FOR DELETE TO authenticated USING (true);

-- RLS policies for icon_mappings
CREATE POLICY "select_icon_mappings" ON icon_mappings FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_icon_mappings" ON icon_mappings FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_icon_mappings" ON icon_mappings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_icon_mappings" ON icon_mappings FOR DELETE TO authenticated USING (true);

-- RLS policies for layout_breakpoints
CREATE POLICY "select_layout_breakpoints" ON layout_breakpoints FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_layout_breakpoints" ON layout_breakpoints FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_layout_breakpoints" ON layout_breakpoints FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_layout_breakpoints" ON layout_breakpoints FOR DELETE TO authenticated USING (true);

-- Create indexes for better query performance
CREATE INDEX idx_color_schemes_project ON color_schemes(project_id);
CREATE INDEX idx_widgets_project ON widgets(project_id);
CREATE INDEX idx_widget_layers_widget ON widget_layers(widget_id);
CREATE INDEX idx_assets_project ON assets(project_id);
CREATE INDEX idx_animations_project ON animations(project_id);
CREATE INDEX idx_formulas_project ON formulas(project_id);
CREATE INDEX idx_icon_mappings_project ON icon_mappings(project_id);
CREATE INDEX idx_layout_breakpoints_project ON layout_breakpoints(project_id);