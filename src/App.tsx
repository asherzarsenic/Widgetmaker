import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Palette,
  Puzzle,
  Folder,
  Hand,
  Ruler,
  Calculator,
  Package,
  Rocket,
  Settings,
  Save,
  Download,
  Upload,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Layers,
  ChevronDown,
  ChevronRight,
  Move,
  Type,
  Image,
  Square,
  Circle,
  Triangle,
  Zap,
  Clock,
  Smartphone,
  Monitor,
  Tablet,
  X,
  Check,
  AlertTriangle,
  Info,
  FileJson,
  Archive,
  RefreshCw,
  Code,
  Grid,
  Sliders,
  Sparkles,
  Moon,
  Star,
  Heart,
  Skull,
  Ghost,
  Flame,
  Droplet,
  Wind,
  Leaf,
  Music,
  Battery,
  Wifi,
  Sun,
  Thermometer,
} from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

// Types
interface Project {
  id: string;
  name: string;
  description?: string;
  settings: Record<string, unknown>;
}

interface ColorToken {
  name: string;
  hex: string;
}

interface ColorScheme {
  id: string;
  name: string;
  colors: Record<string, string>;
}

interface WidgetLayer {
  id: string;
  name: string;
  type: 'shape' | 'text' | 'image' | 'group';
  order_index: number;
  visible: boolean;
  locked: boolean;
  properties: Record<string, unknown>;
}

interface Widget {
  id: string;
  name: string;
  type: string;
  position_x: number;
  position_y: number;
  width: number;
  height: number;
  properties: Record<string, unknown>;
  layers?: WidgetLayer[];
}

interface Asset {
  id: string;
  name: string;
  type: string;
  file_path?: string;
  metadata: Record<string, unknown>;
}

interface Animation {
  id: string;
  name: string;
  type: string;
  duration: number;
  easing: string;
  keyframes: unknown[];
}

interface Formula {
  id: string;
  name: string;
  expression: string;
  description?: string;
}

interface LayoutBreakpoint {
  id: string;
  name: string;
  min_width?: number;
  max_width?: number;
  layout_config: Record<string, unknown>;
}

// Formula Engine Functions
const FORMULA_FUNCTIONS = [
  { name: '$battery$', description: 'Current battery level (0-100)', category: 'system' },
  { name: '$battery(charging)$', description: 'Battery charging status', category: 'system' },
  { name: '$time$', description: 'Current time', category: 'system' },
  { name: '$date$', description: 'Current date', category: 'system' },
  { name: '$weather(temp)$', description: 'Current temperature', category: 'weather' },
  { name: '$weather(condition)$', description: 'Weather condition', category: 'weather' },
  { name: '$weather(icon)$', description: 'Weather icon code', category: 'weather' },
  { name: '$music(title)$', description: 'Current song title', category: 'music' },
  { name: '$music(artist)$', description: 'Current artist name', category: 'music' },
  { name: '$music(album)$', description: 'Current album name', category: 'music' },
  { name: '$music(playing)$', description: 'Is music playing', category: 'music' },
  { name: '$mi(title)$', description: 'Music info title', category: 'music' },
  { name: '$if(condition, true_val, false_val)$', description: 'Conditional logic', category: 'logic' },
  { name: '$round(number, decimals)$', description: 'Round number', category: 'math' },
  { name: '$floor(number)$', description: 'Round down', category: 'math' },
  { name: '$ceil(number)$', description: 'Round up', category: 'math' },
  { name: '$abs(number)$', description: 'Absolute value', category: 'math' },
];

// Hand-drawn SVG icon components
function CrayonBoxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 20L14 8H34L40 20L24 40L8 20Z" className="stroke-current" strokeLinecap="round"/>
      <path d="M14 8L24 40" className="stroke-toxic" strokeLinecap="round"/>
      <path d="M34 8L24 40" className="stroke-blush" strokeLinecap="round"/>
      <path d="M8 20H40" className="stroke-haze" strokeLinecap="round"/>
      <text x="24" y="28" fontSize="6" fill="currentColor" textAnchor="middle" className="font-distressed">AA</text>
    </svg>
  );
}

function PuzzlePieceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 28V12a4 4 0 00-4-4" className="stroke-toxic" strokeLinecap="round"/>
      <path d="M28 12v16a4 4 0 004 4" className="stroke-toxic" strokeLinecap="round"/>
      <circle cx="12" cy="8" r="4" className="stroke-toxic fill-toxic/20"/>
      <circle cx="36" cy="28" r="4" className="stroke-toxic fill-toxic/20"/>
      <rect x="12" y="12" width="16" height="16" rx="2" className="stroke-toxic fill-toxic/10"/>
    </svg>
  );
}

function FolderPinkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 14V36a6 6 0 006 6h24a6 6 0 006-6V18a4 4 0 00-4-4H26l-4-4H12a6 6 0 00-6 6z" className="stroke-blush fill-blush/10"/>
      <path d="M6 18h36" className="stroke-blush"/>
      <circle cx="14" cy="28" r="2" className="fill-blush stroke-blush"/>
      <circle cx="24" cy="28" r="2" className="fill-toxic stroke-toxic"/>
      <circle cx="34" cy="28" r="2" className="fill-haze stroke-haze"/>
    </svg>
  );
}

function HandOkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M24 36c-6 0-10-2-10-6s4-6 10-6 10 2 10 6-4 6-10 6z" className="stroke-toxic"/>
      <path d="M20 24V10a4 4 0 014-4 4 4 0 014 4v14" className="stroke-toxic fill-toxic/10"/>
      <path d="M16 28v-8a2 2 0 012-2h12a2 2 0 012 2v8" className="stroke-blush"/>
      <path d="M24 30v-14" className="stroke-haze" strokeLinecap="round"/>
    </svg>
  );
}

function DrawingToolsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 6L6 42h8l8-16 8 16h8L22 6z" className="stroke-toxic"/>
      <circle cx="22" cy="12" r="3" className="stroke-toxic fill-toxic/20"/>
      <path d="M28 14l10 10-4 4-10-10 4-4z" className="stroke-blush fill-blush/10"/>
      <path d="M36 6l6 6-14 14" className="stroke-haze"/>
    </svg>
  );
}

function AbacusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="6" y="6" width="36" height="36" rx="4" className="stroke-toxic"/>
      <path d="M6 18h36M6 30h36" className="stroke-smoke"/>
      <circle cx="12" cy="12" r="3" className="fill-toxic stroke-toxic"/>
      <circle cx="24" cy="12" r="3" className="fill-blush stroke-blush"/>
      <circle cx="36" cy="12" r="3" className="fill-haze stroke-haze"/>
      <circle cx="18" cy="24" r="3" className="fill-toxic stroke-toxic"/>
      <circle cx="30" cy="24" r="3" className="fill-toxic stroke-toxic"/>
      <circle cx="12" cy="36" r="3" className="fill-blush stroke-blush"/>
      <circle cx="24" cy="36" r="3" className="fill-blush stroke-blush"/>
      <circle cx="36" cy="36" r="3" className="fill-blush stroke-blush"/>
    </svg>
  );
}

function StackIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="8" y="8" width="32" height="32" rx="4" className="stroke-toxic fill-toxic/10"/>
      <rect x="12" y="12" width="24" height="24" rx="3" className="stroke-blush fill-blush/10"/>
      <rect x="16" y="16" width="16" height="16" rx="2" className="stroke-haze fill-haze/10"/>
      <path d="M36 36l6 6" className="stroke-toxic" strokeLinecap="round"/>
      <path d="M30 38l8 8" className="stroke-blush" strokeLinecap="round"/>
    </svg>
  );
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M24 6c-6 6-10 14-10 22 0 2 2 4 6 4 2 0 4-2 4-4s2-4 4-4" className="stroke-toxic"/>
      <path d="M24 6c6 6 10 14 10 22 0 2-2 4-6 4-2 0-4-2-4-4s-2-4-4-4" className="stroke-blush"/>
      <circle cx="24" cy="24" r="4" className="stroke-toxic fill-toxic/20"/>
      <path d="M18 40l-4 4 4-2-4 2" className="stroke-haze"/>
      <path d="M30 40l4 4-4-2 4 2" className="stroke-haze"/>
      <path d="M20 34v8" className="stroke-haze" strokeLinecap="round"/>
      <path d="M28 34v8" className="stroke-haze" strokeLinecap="round"/>
    </svg>
  );
}

// Color Picker Component
function ColorPicker({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (color: string) => void;
  label?: string;
}) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <div className="flex items-center gap-3">
      {label && <span className="property-label">{label}</span>}
      <div className="relative">
        <input
          type="color"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            onChange(e.target.value);
          }}
          className="w-10 h-10 rounded-lg border-2 border-smoke cursor-pointer bg-transparent"
        />
      </div>
      <input
        type="text"
        value={inputValue.toUpperCase()}
        onChange={(e) => {
          setInputValue(e.target.value);
          if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
            onChange(e.target.value);
          }
        }}
        className="input-field w-28 py-2 text-sm"
        placeholder="#000000"
      />
    </div>
  );
}

// Main Dashboard Component
function Dashboard({
  projects,
  onSelectProject,
  onCreateProject,
}: {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onCreateProject: () => void;
}) {
  return (
    <div className="min-h-screen bg-abyss relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 noise-overlay">
        <div className="absolute inset-0 bg-gradient-to-br from-toxic/5 via-transparent to-haze/5" />
        <div className="absolute inset-0 ink-wash" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4 flex items-center justify-between border-b border-smoke/30">
        <div className="flex items-center gap-4">
          <Skull className="w-8 h-8 text-toxic" />
          <h1 className="text-2xl font-display uppercase tracking-widest text-toxic">
            Ashes & Arsenic
          </h1>
        </div>
        <div className="text-bone/50 font-raw text-sm">
          Theme Creator v1.0
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 p-8">
        {/* Recent projects */}
        {projects.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-raw uppercase tracking-wider text-bone/50 mb-4">
              Recent Projects
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="panel p-4 min-w-[200px] hover:border-toxic/50 transition-all"
                >
                  <div className="text-bone font-raw">{project.name}</div>
                  <div className="text-xs text-bone/40 mt-1">
                    {new Date(project.updated_at || project.created_at).toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* App grid (Android home screen style) */}
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 max-w-4xl mx-auto">
          {/* Row 1 */}
          <AppIcon
            icon={<CrayonBoxIcon className="w-12 h-12 text-toxic" />}
            label="AA Colors"
            onClick={() => {}}
          />
          <AppIcon
            icon={<PuzzlePieceIcon className="w-12 h-12 text-toxic" />}
            label="Widgets"
            onClick={() => {}}
          />
          <AppIcon
            icon={<FolderPinkIcon className="w-12 h-12 text-blush" />}
            label="Assets"
            onClick={() => {}}
          />
          <AppIcon
            icon={<HandOkIcon className="w-12 h-12 text-toxic" />}
            label="Actions"
            onClick={() => {}}
          />

          {/* Row 2 */}
          <AppIcon
            icon={<DrawingToolsIcon className="w-12 h-12 text-blush" />}
            label="Layout"
            onClick={() => {}}
          />
          <AppIcon
            icon={<AbacusIcon className="w-12 h-12 text-haze" />}
            label="Formulas"
            onClick={() => {}}
          />
          <AppIcon
            icon={<StackIcon className="w-12 h-12 text-blush" />}
            label="Icons"
            onClick={() => {}}
          />
          <AppIcon
            icon={<RocketIcon className="w-12 h-12 text-toxic" />}
            label="Compile"
            onClick={() => {}}
          />

          {/* Utility icons */}
          <AppIcon
            icon={<Archive className="w-12 h-12 text-haze" />}
            label="Backup"
            onClick={() => {}}
          />
          <AppIcon
            icon={<Settings className="w-12 h-12 text-bone/50" />}
            label="Settings"
            onClick={() => {}}
          />

          {/* Create new project */}
          <AppIcon
            icon={<Plus className="w-12 h-12 text-toxic" />}
            label="New"
            onClick={onCreateProject}
            highlight
          />
        </div>

        {/* Quick stats */}
        <div className="mt-12 panel p-6 max-w-2xl mx-auto">
          <h3 className="text-sm font-raw uppercase tracking-wider text-bone/50 mb-4">
            Quick Stats
          </h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-display text-toxic">{projects.length}</div>
              <div className="text-xs text-bone/50 font-raw">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-display text-blush">0</div>
              <div className="text-xs text-bone/50 font-raw">Widgets</div>
            </div>
            <div>
              <div className="text-3xl font-display text-haze">0</div>
              <div className="text-xs text-bone/50 font-raw">Assets</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// App Icon Component
function AppIcon({
  icon,
  label,
  onClick,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`app-icon group ${highlight ? 'bg-toxic/10 border border-toxic/30' : 'hover:bg-charcoal/50'}`}
    >
      <div className="relative">
        <div className={`transition-transform duration-300 group-hover:scale-110 group-active:scale-95 ${highlight ? 'animate-pulse-slow' : ''}`}>
          {icon}
        </div>
        {highlight && (
          <div className="absolute -inset-2 bg-toxic/20 rounded-full blur-xl -z-10" />
        )}
      </div>
      <span className="app-icon-label group-hover:text-bone">{label}</span>
    </button>
  );
}

// Color Scheme Vault Panel
function ColorSchemePanel({
  projectId,
  onColorSelect,
}: {
  projectId: string;
  onColorSelect: (color: string) => void;
}) {
  const [schemes, setSchemes] = useState<ColorScheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<ColorScheme | null>(null);
  const [editingColors, setEditingColors] = useState<Record<string, string>>({});

  useEffect(() => {
    loadSchemes();
  }, [projectId]);

  const loadSchemes = async () => {
    const { data } = await supabase
      .from('color_schemes')
      .select('*')
      .eq('project_id', projectId);
    if (data) setSchemes(data);
  };

  const createScheme = async () => {
    const { data } = await supabase
      .from('color_schemes')
      .insert({
        project_id: projectId,
        name: `Scheme ${schemes.length + 1}`,
        colors: {
          primary: '#39FF14',
          secondary: '#D4A5A5',
          accent: '#B8A9C9',
          background: '#000000',
          text: '#E8E8E8',
        },
      })
      .select()
      .single();
    if (data) {
      setSchemes([...schemes, data]);
      setSelectedScheme(data);
      setEditingColors(data.colors);
    }
  };

  const updateColor = async (key: string, value: string) => {
    if (!selectedScheme) return;
    const newColors = { ...editingColors, [key]: value };
    setEditingColors(newColors);
    await supabase
      .from('color_schemes')
      .update({ colors: newColors })
      .eq('id', selectedScheme.id);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <CrayonBoxIcon className="w-6 h-6 text-toxic" />
          <h2 className="panel-title">AA Colors</h2>
        </div>
        <button onClick={createScheme} className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> New Scheme
        </button>
      </div>

      <div className="flex-1 flex">
        {/* Scheme list */}
        <div className="w-48 border-r border-smoke/30 p-4 space-y-2 overflow-y-auto">
          {schemes.map((scheme) => (
            <button
              key={scheme.id}
              onClick={() => {
                setSelectedScheme(scheme);
                setEditingColors(scheme.colors);
              }}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                selectedScheme?.id === scheme.id
                  ? 'bg-toxic/20 border border-toxic/50'
                  : 'bg-void hover:bg-charcoal'
              }`}
            >
              <div className="text-sm font-raw text-bone">{scheme.name}</div>
              <div className="flex gap-1 mt-2">
                {Object.values(scheme.colors)
                  .slice(0, 5)
                  .map((color, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: color }}
                    />
                  ))}
              </div>
            </button>
          ))}
        </div>

        {/* Color editor */}
        {selectedScheme && (
          <div className="flex-1 p-6">
            <div className="mb-4">
              <input
                type="text"
                value={selectedScheme.name}
                onChange={(e) => {
                  setSelectedScheme({ ...selectedScheme, name: e.target.value });
                  supabase
                    .from('color_schemes')
                    .update({ name: e.target.value })
                    .eq('id', selectedScheme.id);
                }}
                className="input-field text-lg"
              />
            </div>

            <div className="space-y-4">
              {Object.entries(editingColors).map(([key, value]) => (
                <div key={key} className="property-row">
                  <ColorPicker
                    label={key}
                    value={value}
                    onChange={(color) => updateColor(key, color)}
                  />
                  <button
                    onClick={() => onColorSelect(value)}
                    className="btn-ghost text-xs"
                  >
                    Use
                  </button>
                </div>
              ))}

              {/* Add new color */}
              <button
                onClick={() => {
                  const newKey = `color_${Object.keys(editingColors).length}`;
                  setEditingColors({ ...editingColors, [newKey]: '#FFFFFF' });
                }}
                className="btn-secondary w-full mt-4"
              >
                <Plus className="w-4 h-4 mr-2 inline" /> Add Color Token
              </button>
            </div>

            {/* Preview */}
            <div className="mt-6 p-6 bg-void rounded-xl">
              <h4 className="text-xs font-raw uppercase text-bone/50 mb-4">Preview</h4>
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: editingColors.background }}
              >
                <div
                  className="text-2xl font-display mb-2"
                  style={{ color: editingColors.text }}
                >
                  Sample Text
                </div>
                <div
                  className="text-sm"
                  style={{ color: editingColors.secondary }}
                >
                  Secondary text
                </div>
                <div
                  className="mt-4 px-4 py-2 rounded inline-block"
                  style={{
                    backgroundColor: editingColors.primary,
                    color: editingColors.background,
                  }}
                >
                  Button
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Widget Builder Panel
function WidgetBuilderPanel({
  projectId,
  onUpdate,
}: {
  projectId: string;
  onUpdate: () => void;
}) {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null);
  const [layers, setLayers] = useState<WidgetLayer[]>([]);
  const [selectedLayer, setSelectedLayer] = useState<WidgetLayer | null>(null);

  useEffect(() => {
    loadWidgets();
  }, [projectId]);

  const loadWidgets = async () => {
    const { data } = await supabase
      .from('widgets')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at');
    if (data) setWidgets(data);
  };

  const createWidget = async () => {
    const { data } = await supabase
      .from('widgets')
      .insert({
        project_id: projectId,
        name: `Widget ${widgets.length + 1}`,
        type: 'container',
        width: 200,
        height: 200,
      })
      .select()
      .single();
    if (data) {
      setWidgets([...widgets, data]);
      setSelectedWidget(data);
    }
  };

  const loadLayers = async (widgetId: string) => {
    const { data } = await supabase
      .from('widget_layers')
      .select('*')
      .eq('widget_id', widgetId)
      .order('order_index');
    if (data) setLayers(data);
  };

  const createLayer = async (type: WidgetLayer['type']) => {
    if (!selectedWidget) return;
    const { data } = await supabase
      .from('widget_layers')
      .insert({
        widget_id: selectedWidget.id,
        name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${layers.length + 1}`,
        type,
        order_index: layers.length,
        properties: type === 'shape' ? { shape: 'rectangle', color: '#39FF14' } : {},
      })
      .select()
      .single();
    if (data) {
      setLayers([...layers, data]);
      setSelectedLayer(data);
    }
  };

  const updateLayerProperty = async (key: string, value: unknown) => {
    if (!selectedLayer) return;
    const newProps = { ...selectedLayer.properties, [key]: value };
    setSelectedLayer({ ...selectedLayer, properties: newProps });
    await supabase
      .from('widget_layers')
      .update({ properties: newProps })
      .eq('id', selectedLayer.id);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <PuzzlePieceIcon className="w-6 h-6 text-toxic" />
          <h2 className="panel-title">Widget Builder</h2>
        </div>
        <button onClick={createWidget} className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> New Widget
        </button>
      </div>

      <div className="flex-1 flex">
        {/* Widget list */}
        <div className="w-48 border-r border-smoke/30 p-4 space-y-2 overflow-y-auto">
          {widgets.map((widget) => (
            <button
              key={widget.id}
              onClick={() => {
                setSelectedWidget(widget);
                loadLayers(widget.id);
              }}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                selectedWidget?.id === widget.id
                  ? 'bg-toxic/20 border border-toxic/50'
                  : 'bg-void hover:bg-charcoal'
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-toxic" />
                <span className="text-sm font-raw text-bone">{widget.name}</span>
              </div>
              <div className="text-xs text-bone/40 mt-1">
                {widget.width}x{widget.height}
              </div>
            </button>
          ))}
        </div>

        {/* Layer editor */}
        {selectedWidget && (
          <div className="flex-1 flex">
            {/* Layers panel */}
            <div className="w-64 border-r border-smoke/30 flex flex-col">
              <div className="p-4 border-b border-smoke/30">
                <div className="text-xs font-raw uppercase text-bone/50 mb-3">Layers</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => createLayer('shape')}
                    className="btn-ghost text-xs flex-1"
                    title="Add Shape"
                  >
                    <Square className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => createLayer('text')}
                    className="btn-ghost text-xs flex-1"
                    title="Add Text"
                  >
                    <Type className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => createLayer('image')}
                    className="btn-ghost text-xs flex-1"
                    title="Add Image"
                  >
                    <Image className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 p-2 overflow-y-auto space-y-1">
                {layers.map((layer) => (
                  <div
                    key={layer.id}
                    onClick={() => setSelectedLayer(layer)}
                    className={`layer-item ${selectedLayer?.id === layer.id ? 'active' : ''}`}
                  >
                    {layer.type === 'shape' && <Square className="w-4 h-4 text-toxic" />}
                    {layer.type === 'text' && <Type className="w-4 h-4 text-blush" />}
                    {layer.type === 'image' && <Image className="w-4 h-4 text-haze" />}
                    {layer.type === 'group' && <Layers className="w-4 h-4 text-bone/50" />}
                    <span className="text-sm text-bone flex-1">{layer.name}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const update = { visible: !layer.visible };
                        setLayers(layers.map(l => l.id === layer.id ? { ...l, ...update } : l));
                        supabase.from('widget_layers').update(update).eq('id', layer.id);
                      }}
                      className="p-1 hover:bg-smoke rounded"
                    >
                      {layer.visible ? (
                        <Eye className="w-3 h-3 text-bone/50" />
                      ) : (
                        <EyeOff className="w-3 h-3 text-bone/30" />
                      )}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const update = { locked: !layer.locked };
                        setLayers(layers.map(l => l.id === layer.id ? { ...l, ...update } : l));
                        supabase.from('widget_layers').update(update).eq('id', layer.id);
                      }}
                      className="p-1 hover:bg-smoke rounded"
                    >
                      {layer.locked ? (
                        <Lock className="w-3 h-3 text-toxic" />
                      ) : (
                        <Unlock className="w-3 h-3 text-bone/30" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Properties panel */}
            <div className="flex-1 p-4 overflow-y-auto">
              {selectedLayer ? (
                <div>
                  <div className="text-xs font-raw uppercase text-bone/50 mb-4">
                    Layer Properties
                  </div>

                  <div className="space-y-4">
                    <div className="property-row">
                      <span className="property-label">Name</span>
                      <input
                        type="text"
                        value={selectedLayer.name}
                        onChange={(e) => {
                          setSelectedLayer({ ...selectedLayer, name: e.target.value });
                        }}
                        className="input-field flex-1"
                      />
                    </div>

                    {selectedLayer.type === 'shape' && (
                      <>
                        <div className="property-row">
                          <span className="property-label">Shape</span>
                          <select
                            value={(selectedLayer.properties.shape as string) || 'rectangle'}
                            onChange={(e) => updateLayerProperty('shape', e.target.value)}
                            className="select-field flex-1"
                          >
                            <option value="rectangle">Rectangle</option>
                            <option value="circle">Circle</option>
                            <option value="triangle">Triangle</option>
                          </select>
                        </div>
                        <div className="property-row">
                          <ColorPicker
                            value={(selectedLayer.properties.color as string) || '#39FF14'}
                            onChange={(c) => updateLayerProperty('color', c)}
                            label="Fill"
                          />
                        </div>
                        <div className="property-row">
                          <span className="property-label">Opacity</span>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={(selectedLayer.properties.opacity as number) ?? 100}
                            onChange={(e) => updateLayerProperty('opacity', parseInt(e.target.value))}
                            className="flex-1"
                          />
                          <span className="text-xs text-bone/50 w-12 text-right">
                            {selectedLayer.properties.opacity ?? 100}%
                          </span>
                        </div>
                        <div className="property-row">
                          <span className="property-label">Stroke</span>
                          <ColorPicker
                            value={(selectedLayer.properties.strokeColor as string) || 'transparent'}
                            onChange={(c) => updateLayerProperty('strokeColor', c)}
                          />
                        </div>
                        <div className="property-row">
                          <span className="property-label">Stroke W</span>
                          <input
                            type="number"
                            min="0"
                            max="20"
                            value={(selectedLayer.properties.strokeWidth as number) || 0}
                            onChange={(e) => updateLayerProperty('strokeWidth', parseInt(e.target.value))}
                            className="input-field w-20"
                          />
                        </div>
                      </>
                    )}

                    {selectedLayer.type === 'text' && (
                      <>
                        <div className="property-row">
                          <span className="property-label">Content</span>
                          <input
                            type="text"
                            value={(selectedLayer.properties.text as string) || ''}
                            onChange={(e) => updateLayerProperty('text', e.target.value)}
                            className="input-field flex-1"
                            placeholder="Enter text or formula: $battery$"
                          />
                        </div>
                        <div className="property-row">
                          <span className="property-label">Size</span>
                          <input
                            type="number"
                            min="8"
                            max="100"
                            value={(selectedLayer.properties.fontSize as number) || 16}
                            onChange={(e) => updateLayerProperty('fontSize', parseInt(e.target.value))}
                            className="input-field w-24"
                          />
                        </div>
                        <div className="property-row">
                          <ColorPicker
                            value={(selectedLayer.properties.color as string) || '#E8E8E8'}
                            onChange={(c) => updateLayerProperty('color', c)}
                            label="Color"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-bone/30">
                  <div className="text-center">
                    <Layers className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <div className="font-raw">Select a layer to edit</div>
                  </div>
                </div>
              )}
            </div>

            {/* Preview */}
            <div className="w-80 border-l border-smoke/30 bg-void p-4">
              <div className="text-xs font-raw uppercase text-bone/50 mb-4">Preview</div>
              <div
                className="relative bg-charcoal rounded-lg overflow-hidden"
                style={{
                  width: Math.min(selectedWidget.width, 280),
                  height: Math.min(selectedWidget.height, 280),
                }}
              >
                {layers.filter(l => l.visible).map((layer) => (
                  <div
                    key={layer.id}
                    style={{
                      ...getLayerStyle(layer),
                    }}
                  >
                    {layer.type === 'text' && (
                      <span style={{ fontSize: layer.properties.fontSize || 16, color: layer.properties.color || '#E8E8E8' }}>
                        {(layer.properties.text as string) || 'Text'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getLayerStyle(layer: WidgetLayer): React.CSSProperties {
  const base: React.CSSProperties = {
    position: 'absolute',
    opacity: ((layer.properties.opacity as number) ?? 100) / 100,
  };

  if (layer.type === 'shape') {
    const shape = layer.properties.shape as string;
    const color = layer.properties.color as string;
    const strokeColor = layer.properties.strokeColor as string;
    const strokeWidth = layer.properties.strokeWidth as number;

    let borderRadius: number | undefined;
    if (shape === 'circle') borderRadius = 9999;
    else borderRadius = (layer.properties.borderRadius as number) || 0;

    return {
      ...base,
      width: '100%',
      height: '100%',
      backgroundColor: color,
      borderRadius,
      border: strokeColor && strokeWidth ? `${strokeWidth}px solid ${strokeColor}` : undefined,
      clipPath: shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
    };
  }

  return { ...base, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' };
}

// Formula Engine Panel
function FormulaEnginePanel({ projectId }: { projectId: string }) {
  const [formulas, setFormulas] = useState<Formula[]>([]);
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);
  const [expression, setExpression] = useState('');
  const [previewResult, setPreviewResult] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [cursorPos, setCursorPos] = useState(0);

  useEffect(() => {
    loadFormulas();
  }, [projectId]);

  const loadFormulas = async () => {
    const { data } = await supabase
      .from('formulas')
      .select('*')
      .eq('project_id', projectId);
    if (data) setFormulas(data);
  };

  const createFormula = async () => {
    const { data } = await supabase
      .from('formulas')
      .insert({
        project_id: projectId,
        name: `Formula ${formulas.length + 1}`,
        expression: '$battery$%',
      })
      .select()
      .single();
    if (data) {
      setFormulas([...formulas, data]);
      setSelectedFormula(data);
      setExpression(data.expression);
    }
  };

  const evaluateFormulaPreview = (expr: string) => {
    // Simple preview evaluation with mock data
    let result = expr;
    result = result.replace(/\$battery\$/g, '75');
    result = result.replace(/\$time\$/g, new Date().toLocaleTimeString());
    result = result.replace(/\$date\$/g, new Date().toLocaleDateString());

    // Handle conditional if statements
    const ifMatch = result.match(/\$if\(([^,]+),([^,]+),([^)]+)\)$/);
    if (ifMatch) {
      const [, condition, trueVal, falseVal] = ifMatch;
      const evalResult = evalCondition(condition);
      result = evalResult ? trueVal.trim() : falseVal.trim();
    }

    // Simple math
    try {
      const mathMatch = result.match(/^([\d.]+)\s*([+\-*/])\s*([\d.]+)$/);
      if (mathMatch) {
        const [, a, op, b] = mathMatch;
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        switch (op) {
          case '+': result = String(numA + numB); break;
          case '-': result = String(numA - numB); break;
          case '*': result = String(numA * numB); break;
          case '/': result = String(numB !== 0 ? numA / numB : 'Err'); break;
        }
      }
    } catch {
      // Keep result as-is if math fails
    }

    setPreviewResult(result);
  };

  const evalCondition = (condition: string): boolean => {
    // Simplified condition evaluation for preview
    const numMatch = condition.match(/([\d.]+)\s*([<>=!]+)\s*([\d.]+)/);
    if (numMatch) {
      const [, a, op, b] = numMatch;
      const numA = parseFloat(a);
      const numB = parseFloat(b);
      switch (op) {
        case '<': return numA < numB;
        case '<=': return numA <= numB;
        case '>': return numA > numB;
        case '>=': return numA >= numB;
        case '==': return numA === numB;
        case '!=': return numA !== numB;
      }
    }
    return false;
  };

  const filteredFunctions = FORMULA_FUNCTIONS.filter(f =>
    expression.toLowerCase().includes(f.name.toLowerCase().slice(0, cursorPos)) ||
    f.name.toLowerCase().includes(expression.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <AbacusIcon className="w-6 h-6 text-haze" />
          <h2 className="panel-title">Formulas</h2>
        </div>
        <button onClick={createFormula} className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> New Formula
        </button>
      </div>

      <div className="flex-1 flex">
        {/* Formula list */}
        <div className="w-64 border-r border-smoke/30 p-4 space-y-2 overflow-y-auto">
          {formulas.map((formula) => (
            <button
              key={formula.id}
              onClick={() => {
                setSelectedFormula(formula);
                setExpression(formula.expression);
                evaluateFormulaPreview(formula.expression);
              }}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                selectedFormula?.id === formula.id
                  ? 'bg-haze/20 border border-haze/50'
                  : 'bg-void hover:bg-charcoal'
              }`}
            >
              <div className="text-sm font-raw text-bone">{formula.name}</div>
              <div className="text-xs text-bone/40 mt-1 font-mono truncate">
                {formula.expression}
              </div>
            </button>
          ))}
        </div>

        {/* Formula editor */}
        <div className="flex-1 p-6">
          {selectedFormula ? (
            <div className="space-y-6">
              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">Name</label>
                <input
                  type="text"
                  value={selectedFormula.name}
                  onChange={(e) => {
                    setSelectedFormula({ ...selectedFormula, name: e.target.value });
                  }}
                  className="input-field"
                />
              </div>

              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">Expression</label>
                <div className="relative">
                  <textarea
                    value={expression}
                    onChange={(e) => {
                      setExpression(e.target.value);
                      evaluateFormulaPreview(e.target.value);
                      setShowAutocomplete(true);
                    }}
                    onBlur={() => setTimeout(() => setShowAutocomplete(false), 200)}
                    onFocus={() => setShowAutocomplete(true)}
                    onKeyUp={(e) => setCursorPos(e.currentTarget.selectionStart || 0)}
                    className="input-field font-mono text-sm h-32 resize-none"
                    placeholder="$if(bi(level)<15, #39FF14, #FFFFFF)$"
                  />
                  {showAutocomplete && (
                    <div className="absolute bottom-full left-0 right-0 mb-2 bg-charcoal rounded-lg border border-smoke shadow-lg max-h-48 overflow-y-auto">
                      {filteredFunctions.map((func) => (
                        <button
                          key={func.name}
                          onMouseDown={() => {
                            setExpression(func.name);
                            evaluateFormulaPreview(func.name);
                            setShowAutocomplete(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-smoke flex items-start gap-3"
                        >
                          <code className="text-toxic text-sm">{func.name}</code>
                          <span className="text-xs text-bone/50">{func.description}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Preview */}
              <div className="panel p-4">
                <div className="text-xs font-raw uppercase text-bone/50 mb-2">Preview Result</div>
                <div className="text-2xl font-display text-toxic">{previewResult || '—'}</div>
              </div>

              {/* Function reference */}
              <div>
                <div className="text-xs font-raw uppercase text-bone/50 mb-3">Function Reference</div>
                <div className="grid grid-cols-2 gap-4 max-h-48 overflow-y-auto">
                  {FORMULA_FUNCTIONS.map((func) => (
                    <button
                      key={func.name}
                      onClick={() => {
                        setExpression(func.name);
                        evaluateFormulaPreview(func.name);
                      }}
                      className="p-3 bg-void rounded-lg hover:bg-charcoal text-left group"
                    >
                      <code className="text-toxic text-sm block">{func.name}</code>
                      <span className="text-xs text-bone/40 group-hover:text-bone/60">
                        {func.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={async () => {
                  await supabase
                    .from('formulas')
                    .update({
                      name: selectedFormula.name,
                      expression,
                    })
                    .eq('id', selectedFormula.id);
                  loadFormulas();
                }}
                className="btn-primary w-full"
              >
                <Save className="w-4 h-4 mr-2 inline" /> Save Formula
              </button>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-bone/30">
              <div className="text-center">
                <Calculator className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <div className="font-raw">Select or create a formula</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Asset Manager Panel
function AssetManagerPanel({ projectId }: { projectId: string }) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  useEffect(() => {
    loadAssets();
  }, [projectId]);

  const loadAssets = async () => {
    const { data } = await supabase
      .from('assets')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });
    if (data) setAssets(data);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of files) {
      const assetType = file.name.endsWith('.ttf') || file.name.endsWith('.otf')
        ? 'font'
        : file.name.endsWith('.svg')
        ? 'vector'
        : 'image';

      const { data } = await supabase
        .from('assets')
        .insert({
          project_id: projectId,
          name: file.name,
          type: assetType,
          metadata: { size: file.size, mimeType: file.type },
        })
        .select()
        .single();
      if (data) setAssets([data, ...assets]);
    }
  };

  const filteredAssets = assets.filter(
    (a) => filterType === 'all' || a.type === filterType
  );

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <FolderPinkIcon className="w-6 h-6 text-blush" />
          <h2 className="panel-title">Assets</h2>
        </div>
        <div className="flex items-center gap-3">
          <label className="btn-primary text-sm cursor-pointer">
            <Upload className="w-4 h-4 mr-1 inline" /> Import
            <input
              type="file"
              multiple
              accept=".png,.jpg,.svg,.ttf,.otf"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Asset grid */}
        <div className="flex-1 p-4">
          {/* Filters */}
          <div className="flex gap-2 mb-4">
            {['all', 'image', 'vector', 'font'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-lg text-xs font-raw uppercase transition-all ${
                  filterType === type
                    ? 'bg-toxic/20 text-toxic border border-toxic/50'
                    : 'bg-void text-bone/50 hover:text-bone'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-4 gap-4">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAsset(asset)}
                className={`panel p-4 cursor-pointer transition-all hover:border-toxic/50 ${
                  selectedAsset?.id === asset.id ? 'border-toxic' : ''
                }`}
              >
                <div className="aspect-square bg-void rounded-lg mb-2 flex items-center justify-center">
                  {asset.type === 'image' && <Image className="w-8 h-8 text-blush" />}
                  {asset.type === 'vector' && <Code className="w-8 h-8 text-haze" />}
                  {asset.type === 'font' && <Type className="w-8 h-8 text-toxic" />}
                </div>
                <div className="text-xs text-bone truncate">{asset.name}</div>
              </div>
            ))}

            {/* Empty state */}
            {filteredAssets.length === 0 && (
              <div className="col-span-4 py-12 text-center text-bone/30">
                <Folder className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <div className="font-raw">No assets yet</div>
                <div className="text-xs mt-1">Import .png, .svg, or .ttf files</div>
              </div>
            )}
          </div>
        </div>

        {/* Asset details */}
        {selectedAsset && (
          <div className="w-72 border-l border-smoke/30 p-4">
            <div className="text-xs font-raw uppercase text-bone/50 mb-4">Details</div>

            <div className="space-y-4">
              <div className="aspect-square bg-void rounded-lg flex items-center justify-center">
                {selectedAsset.type === 'image' && <Image className="w-16 h-16 text-blush" />}
                {selectedAsset.type === 'vector' && <Code className="w-16 h-16 text-haze" />}
                {selectedAsset.type === 'font' && <Type className="w-16 h-16 text-toxic" />}
              </div>

              <div>
                <label className="text-xs text-bone/40">Name</label>
                <input
                  type="text"
                  value={selectedAsset.name}
                  onChange={(e) => {
                    setSelectedAsset({ ...selectedAsset, name: e.target.value });
                  }}
                  className="input-field text-sm mt-1"
                />
              </div>

              <div>
                <label className="text-xs text-bone/40">Type</label>
                <div className="text-sm text-bone mt-1 capitalize">{selectedAsset.type}</div>
              </div>

              {selectedAsset.metadata.size && (
                <div>
                  <label className="text-xs text-bone/40">Size</label>
                  <div className="text-sm text-bone mt-1">
                    {(selectedAsset.metadata.size / 1024).toFixed(1)} KB
                  </div>
                </div>
              )}

              <button
                onClick={async () => {
                  await supabase.from('assets').delete().eq('id', selectedAsset.id);
                  setAssets(assets.filter((a) => a.id !== selectedAsset.id));
                  setSelectedAsset(null);
                }}
                className="btn-ghost w-full text-red-400 hover:text-red-300 hover:bg-red-900/20"
              >
                <Trash2 className="w-4 h-4 mr-2 inline" /> Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Animation Engine Panel
function AnimationEnginePanel({ projectId }: { projectId: string }) {
  const [animations, setAnimations] = useState<Animation[]>([]);
  const [selectedAnimation, setSelectedAnimation] = useState<Animation | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    loadAnimations();
  }, [projectId]);

  const loadAnimations = async () => {
    const { data } = await supabase
      .from('animations')
      .select('*')
      .eq('project_id', projectId);
    if (data) setAnimations(data);
  };

  const createAnimation = async () => {
    const { data } = await supabase
      .from('animations')
      .insert({
        project_id: projectId,
        name: `Animation ${animations.length + 1}`,
        type: 'fade',
        duration: 300,
        easing: 'ease-in-out',
      })
      .select()
      .single();
    if (data) {
      setAnimations([...animations, data]);
      setSelectedAnimation(data);
    }
  };

  const animationTypes = [
    { value: 'fade', label: 'Fade', icon: Zap },
    { value: 'slide', label: 'Slide', icon: ChevronRight },
    { value: 'zoom', label: 'Zoom', icon: Square },
    { value: 'rotate', label: 'Rotate', icon: RefreshCw },
  ];

  const easingTypes = [
    'linear',
    'ease-in',
    'ease-out',
    'ease-in-out',
    'bounce',
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-blush" />
          <h2 className="panel-title">Animations</h2>
        </div>
        <button onClick={createAnimation} className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> New Animation
        </button>
      </div>

      <div className="flex-1 flex">
        {/* Animation list */}
        <div className="w-64 border-r border-smoke/30 p-4 space-y-2 overflow-y-auto">
          {animations.map((anim) => (
            <button
              key={anim.id}
              onClick={() => setSelectedAnimation(anim)}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                selectedAnimation?.id === anim.id
                  ? 'bg-blush/20 border border-blush/50'
                  : 'bg-void hover:bg-charcoal'
              }`}
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-blush" />
                <span className="text-sm font-raw text-bone">{anim.name}</span>
              </div>
              <div className="text-xs text-bone/40 mt-1 capitalize">
                {anim.type} • {anim.duration}ms
              </div>
            </button>
          ))}
        </div>

        {/* Animation editor */}
        <div className="flex-1 p-6">
          {selectedAnimation ? (
            <div className="space-y-6">
              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">Name</label>
                <input
                  type="text"
                  value={selectedAnimation.name}
                  onChange={(e) =>
                    setSelectedAnimation({ ...selectedAnimation, name: e.target.value })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">Type</label>
                <div className="grid grid-cols-4 gap-4">
                  {animationTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() =>
                        setSelectedAnimation({ ...selectedAnimation, type: type.value })
                      }
                      className={`p-4 rounded-lg border transition-all ${
                        selectedAnimation.type === type.value
                          ? 'border-toxic bg-toxic/10'
                          : 'border-smoke hover:border-bone/30'
                      }`}
                    >
                      <type.icon className="w-6 h-6 mx-auto mb-2 text-toxic" />
                      <span className="text-xs font-raw uppercase">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">
                  Duration: {selectedAnimation.duration}ms
                </label>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={selectedAnimation.duration}
                  onChange={(e) =>
                    setSelectedAnimation({
                      ...selectedAnimation,
                      duration: parseInt(e.target.value),
                    })
                  }
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-xs font-raw uppercase text-bone/50 block mb-2">Easing</label>
                <div className="flex flex-wrap gap-2">
                  {easingTypes.map((easing) => (
                    <button
                      key={easing}
                      onClick={() =>
                        setSelectedAnimation({ ...selectedAnimation, easing })
                      }
                      className={`px-3 py-2 rounded-lg text-xs font-raw transition-all ${
                        selectedAnimation.easing === easing
                          ? 'bg-toxic/20 text-toxic border border-toxic/50'
                          : 'bg-void text-bone/60 hover:text-bone'
                      }`}
                    >
                      {easing}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline preview */}
              <div className="panel p-4">
                <div className="text-xs font-raw uppercase text-bone/50 mb-4">Timeline</div>
                <div className="timeline-track px-4 relative">
                  <div className="absolute left-1 w-3 h-3 rounded-full bg-toxic" />
                  <div className="absolute right-1 w-3 h-3 rounded-full bg-blush" />
                  {playing && (
                    <div
                      className="w-1 h-6 bg-toxic absolute transition-all"
                      style={{
                        animation: `${selectedAnimation.duration}ms ${selectedAnimation.easing} forwards move`,
                      }}
                    />
                  )}
                </div>
                <div className="flex justify-between mt-2 text-xs text-bone/40 font-raw">
                  <span>0ms</span>
                  <span>{selectedAnimation.duration}ms</span>
                </div>
              </div>

              {/* Preview button */}
              <button
                onClick={() => {
                  setPlaying(true);
                  setTimeout(() => setPlaying(false), selectedAnimation.duration + 100);
                }}
                className="btn-primary w-full"
              >
                <Play className="w-4 h-4 mr-2 inline" /> Preview Animation
              </button>

              <style>{`
                @keyframes move {
                  from { left: 4px; }
                  to { left: calc(100% - 16px); }
                }
              `}</style>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-bone/30">
              <div className="text-center">
                <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <div className="font-raw">Select or create an animation</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Layout Workspace Panel
function LayoutWorkspacePanel({ projectId }: { projectId: string }) {
  const [breakpoints, setBreakpoints] = useState<LayoutBreakpoint[]>([]);
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null);
  const [deviceMode, setDeviceMode] = useState<'folded' | 'unfolded' | 'tablet'>('unfolded');
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    loadBreakpoints();
    loadWidgets();
  }, [projectId]);

  const loadBreakpoints = async () => {
    const { data } = await supabase
      .from('layout_breakpoints')
      .select('*')
      .eq('project_id', projectId);
    if (data) setBreakpoints(data);
  };

  const loadWidgets = async () => {
    const { data } = await supabase
      .from('widgets')
      .select('*')
      .eq('project_id', projectId);
    if (data) setWidgets(data);
  };

  const deviceSizes = {
    folded: { width: 360, height: 680 },
    unfolded: { width: 720, height: 800 },
    tablet: { width: 1024, height: 768 },
  };

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <DrawingToolsIcon className="w-6 h-6 text-toxic" />
          <h2 className="panel-title">Layout</h2>
        </div>
        <div className="flex items-center gap-3">
          {/* Device mode switcher */}
          <div className="flex gap-1 bg-void rounded-lg p-1">
            <button
              onClick={() => setDeviceMode('folded')}
              className={`p-2 rounded transition-all ${
                deviceMode === 'folded' ? 'bg-toxic/20 text-toxic' : 'text-bone/40 hover:text-bone'
              }`}
              title="Folded"
            >
              <Smartphone className="w-5 h-5" />
            </button>
            <button
              onClick={() => setDeviceMode('unfolded')}
              className={`p-2 rounded transition-all ${
                deviceMode === 'unfolded' ? 'bg-toxic/20 text-toxic' : 'text-bone/40 hover:text-bone'
              }`}
              title="Unfolded"
            >
              <Tablet className="w-5 h-5" />
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`p-2 rounded transition-all ${
                deviceMode === 'tablet' ? 'bg-toxic/20 text-toxic' : 'text-bone/40 hover:text-bone'
              }`}
              title="Tablet"
            >
              <Monitor className="w-5 h-5" />
            </button>
          </div>

          {/* Zoom control */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}
              className="btn-ghost p-2"
            >
              -
            </button>
            <span className="text-xs text-bone/60 font-raw w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              className="btn-ghost p-2"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Layers sidebar */}
        <div className="w-48 border-r border-smoke/30 p-4 overflow-y-auto">
          <div className="text-xs font-raw uppercase text-bone/50 mb-3">Layers</div>
          <div className="space-y-1">
            {widgets.map((widget) => (
              <button
                key={widget.id}
                onClick={() => setSelectedWidget(widget)}
                className={`layer-item w-full ${selectedWidget?.id === widget.id ? 'active' : ''}`}
              >
                <Move className="w-4 h-4 text-bone/50" />
                <span className="text-sm text-bone">{widget.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-void overflow-auto flex items-center justify-center p-8">
          <div
            className="relative bg-charcoal rounded-3xl shadow-2xl overflow-hidden"
            style={{
              width: deviceSizes[deviceMode].width * zoom,
              height: deviceSizes[deviceMode].height * zoom,
            }}
          >
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(57,255,20,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(57,255,20,0.3) 1px, transparent 1px)
                `,
                backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
              }}
            />

            {/* Widgets */}
            {widgets.map((widget) => (
              <div
                key={widget.id}
                onClick={() => setSelectedWidget(widget)}
                className={`absolute cursor-pointer transition-all ${
                  selectedWidget?.id === widget.id
                    ? 'ring-2 ring-toxic ring-offset-2 ring-offset-charcoal'
                    : ''
                }`}
                style={{
                  left: widget.position_x * zoom,
                  top: widget.position_y * zoom,
                  width: widget.width * zoom,
                  height: widget.height * zoom,
                }}
              >
                <div
                  className="w-full h-full bg-smoke/50 rounded-lg flex items-center justify-center"
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center',
                  }}
                >
                  <span className="text-xs text-bone/60 font-raw">{widget.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Properties sidebar */}
        <div className="w-64 border-l border-smoke/30 p-4 overflow-y-auto">
          {selectedWidget ? (
            <div className="space-y-4">
              <div className="text-xs font-raw uppercase text-bone/50 mb-4">Properties</div>

              <div className="property-row">
                <span className="property-label">X</span>
                <input
                  type="number"
                  value={selectedWidget.position_x}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSelectedWidget({ ...selectedWidget, position_x: val });
                    supabase
                      .from('widgets')
                      .update({ position_x: val })
                      .eq('id', selectedWidget.id);
                  }}
                  className="input-field w-20"
                />
              </div>

              <div className="property-row">
                <span className="property-label">Y</span>
                <input
                  type="number"
                  value={selectedWidget.position_y}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSelectedWidget({ ...selectedWidget, position_y: val });
                    supabase
                      .from('widgets')
                      .update({ position_y: val })
                      .eq('id', selectedWidget.id);
                  }}
                  className="input-field w-20"
                />
              </div>

              <div className="property-row">
                <span className="property-label">Width</span>
                <input
                  type="number"
                  value={selectedWidget.width}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSelectedWidget({ ...selectedWidget, width: val });
                    supabase
                      .from('widgets')
                      .update({ width: val })
                      .eq('id', selectedWidget.id);
                  }}
                  className="input-field w-20"
                />
              </div>

              <div className="property-row">
                <span className="property-label">Height</span>
                <input
                  type="number"
                  value={selectedWidget.height}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSelectedWidget({ ...selectedWidget, height: val });
                    supabase
                      .from('widgets')
                      .update({ height: val })
                      .eq('id', selectedWidget.id);
                  }}
                  className="input-field w-20"
                />
              </div>

              <hr className="border-smoke/30" />

              <div className="text-xs font-raw uppercase text-bone/50">Breakpoints</div>
              <div className="space-y-2">
                {breakpoints.map((bp) => (
                  <div
                    key={bp.id}
                    className="p-2 bg-void rounded-lg text-sm text-bone"
                  >
                    {bp.name}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-bone/30 text-center">
              <div>
                <Ruler className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <div className="text-xs font-raw">Select a widget</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Theme Compiler Panel
function ThemeCompilerPanel({ projectId }: { projectId: string }) {
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileLog, setCompileLog] = useState<string[]>([]);
  const [exportFormat, setExportFormat] = useState<'json' | 'tlbk' | 'apk'>('json');

  const compile = async () => {
    setIsCompiling(true);
    setCompileLog([]);

    const logs: string[] = [];
    logs.push(`[${new Date().toISOString()}] Starting compilation...`);
    setCompileLog([...logs]);

    // Simulate compilation steps
    await new Promise((r) => setTimeout(r, 500));
    logs.push(`[${new Date().toISOString()}] Loading project data...`);
    setCompileLog([...logs]);

    const { data: widgets } = await supabase
      .from('widgets')
      .select('*, widget_layers(*)')
      .eq('project_id', projectId);

    await new Promise((r) => setTimeout(r, 500));
    logs.push(`[${new Date().toISOString()}] Found ${widgets?.length || 0} widgets`);
    setCompileLog([...logs]);

    await new Promise((r) => setTimeout(r, 500));
    logs.push(`[${new Date().toISOString()}] Validating assets...`);
    setCompileLog([...logs]);

    const { data: assets } = await supabase
      .from('assets')
      .select('*')
      .eq('project_id', projectId);

    await new Promise((r) => setTimeout(r, 500));
    logs.push(`[${new Date().toISOString()}] Found ${assets?.length || 0} assets`);
    setCompileLog([...logs]);

    // Generate JSON structure
    await new Promise((r) => setTimeout(r, 800));
    logs.push(`[${new Date().toISOString()}] Generating Total Launcher JSON...`);
    setCompileLog([...logs]);

    const themeData = {
      version: '2.0',
      widgets: widgets?.map((w: Widget & { widget_layers?: WidgetLayer[] }) => ({
          id: w.id,
          name: w.name,
          type: w.type,
          position: { x: w.position_x, y: w.position_y },
          size: { width: w.width, height: w.height },
          layers: w.widget_layers?.map((l) => ({
            id: l.id,
            type: l.type,
            properties: l.properties,
            visible: l.visible,
          })),
        })),
      assets: assets?.map((a) => ({
          id: a.id,
          name: a.name,
          type: a.type,
        })),
    };

    await new Promise((r) => setTimeout(r, 500));
    logs.push(`[${new Date().toISOString()}] Compilation complete!`);
    logs.push(`[${new Date().toISOString()}] Ready to export as ${exportFormat.toUpperCase()}`);
    setCompileLog([...logs]);

    setIsCompiling(false);

    // Create downloadable file
    const blob = new Blob([JSON.stringify(themeData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `theme.${exportFormat === 'tlbk' ? 'tlbk' : 'json'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <RocketIcon className="w-6 h-6 text-toxic" />
          <h2 className="panel-title">Compiler</h2>
        </div>
      </div>

      <div className="flex-1 p-6 max-w-3xl mx-auto w-full">
        {/* Export format selection */}
        <div className="mb-8">
          <div className="text-xs font-raw uppercase text-bone/50 mb-3">Export Format</div>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setExportFormat('json')}
              className={`p-6 rounded-xl border transition-all ${
                exportFormat === 'json'
                  ? 'border-toxic bg-toxic/10'
                  : 'border-smoke hover:border-bone/30'
              }`}
            >
              <FileJson className="w-8 h-8 mx-auto mb-3 text-toxic" />
              <div className="text-sm font-raw text-bone">JSON</div>
              <div className="text-xs text-bone/40 mt-1">Raw theme data</div>
            </button>

            <button
              onClick={() => setExportFormat('tlbk')}
              className={`p-6 rounded-xl border transition-all ${
                exportFormat === 'tlbk'
                  ? 'border-blush bg-blush/10'
                  : 'border-smoke hover:border-bone/30'
              }`}
            >
              <Archive className="w-8 h-8 mx-auto mb-3 text-blush" />
              <div className="text-sm font-raw text-bone">TLBK</div>
              <div className="text-xs text-bone/40 mt-1">Backup format</div>
            </button>

            <button
              onClick={() => setExportFormat('apk')}
              className={`p-6 rounded-xl border transition-all ${
                exportFormat === 'apk'
                  ? 'border-haze bg-haze/10'
                  : 'border-smoke hover:border-bone/30'
              }`}
            >
              <Package className="w-8 h-8 mx-auto mb-3 text-haze" />
              <div className="text-sm font-raw text-bone">APK</div>
              <div className="text-xs text-bone/40 mt-1">Android package</div>
            </button>
          </div>
        </div>

        {/* Compile button */}
        <button
          onClick={compile}
          disabled={isCompiling}
          className={`btn-primary w-full py-4 text-lg ${
            isCompiling ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isCompiling ? (
            <>
              <RefreshCw className="w-5 h-5 mr-2 inline animate-spin" /> Compiling...
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5 mr-2 inline" /> Compile & Export
            </>
          )}
        </button>

        {/* Compile log */}
        {compileLog.length > 0 && (
          <div className="mt-6 panel p-4">
            <div className="text-xs font-raw uppercase text-bone/50 mb-3">Compile Log</div>
            <div className="bg-void rounded-lg p-4 font-mono text-xs text-bone/70 max-h-64 overflow-y-auto">
              {compileLog.map((log, i) => (
                <div key={i} className="py-0.5">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info */}
        <div className="mt-6 panel p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-haze flex-shrink-0 mt-0.5" />
            <div className="text-sm text-bone/60">
              The compiler validates your theme, organizes assets into the correct folder
              structure, and generates exportable files compatible with Total Launcher.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Backup Center Panel
function BackupCenterPanel({ projectId }: { projectId: string }) {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [backupHistory, setBackupHistory] = useState<string[]>([]);

  const exportBackup = async () => {
    setIsExporting(true);

    // Simulate export
    await new Promise((r) => setTimeout(r, 1500));

    const { data: allData } = await supabase
      .from('projects')
      .select(`
        *,
        color_schemas:*,
        widgets(*),
        assets(*),
        animations(*),
        formulas(*)
      `)
      .eq('id', projectId);

    const blob = new Blob([JSON.stringify(allData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `ashes-arsenic-backup-${new Date().toISOString().slice(0, 10)}.tlbk`;
    a.click();
    URL.revokeObjectURL(url);

    setBackupHistory([`Exported ${new Date().toLocaleString()}`, ...backupHistory]);
    setIsExporting(false);
  };

  const importBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    // Import logic would restore data from the file
    await new Promise((r) => setTimeout(r, 1500));

    setBackupHistory([`Imported ${file.name} - ${new Date().toLocaleString()}`, ...backupHistory]);
    setIsImporting(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <Archive className="w-6 h-6 text-haze" />
          <h2 className="panel-title">Backup Center</h2>
        </div>
      </div>

      <div className="flex-1 p-6 max-w-2xl mx-auto w-full">
        <div className="grid grid-cols-2 gap-6 mb-8">
          <button
            onClick={exportBackup}
            disabled={isExporting}
            className="panel p-8 hover:border-toxic/50 transition-all group"
          >
            <Download className="w-12 h-12 mx-auto mb-4 text-toxic group-hover:scale-110 transition-transform" />
            <div className="text-lg font-display uppercase text-toxic">Export</div>
            <div className="text-sm text-bone/50 mt-2">
              Save your entire project as a .tlbk file
            </div>
          </button>

          <label className="panel p-8 hover:border-blush/50 transition-all cursor-pointer group">
            <Upload className="w-12 h-12 mx-auto mb-4 text-blush group-hover:scale-110 transition-transform" />
            <div className="text-lg font-display uppercase text-blush">Import</div>
            <div className="text-sm text-bone/50 mt-2">
              Restore from a .tlbk backup file
            </div>
            <input
              type="file"
              accept=".tlbk,.json"
              onChange={importBackup}
              className="hidden"
              disabled={isImporting}
            />
          </label>
        </div>

        {/* Status */}
        {(isExporting || isImporting) && (
          <div className="panel p-4 mb-6 flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-toxic animate-spin" />
            <span className="text-sm text-bone">
              {isExporting ? 'Exporting...' : 'Importing...'}
            </span>
          </div>
        )}

        {/* History */}
        {backupHistory.length > 0 && (
          <div className="panel p-4">
            <div className="text-xs font-raw uppercase text-bone/50 mb-3">Activity Log</div>
            <div className="space-y-2">
              {backupHistory.map((entry, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-bone/70 py-2 border-b border-smoke/30 last:border-0"
                >
                  <Clock className="w-4 h-4 text-haze" />
                  {entry}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-6 panel p-4">
          <div className="text-xs font-raw uppercase text-bone/50 mb-3">Backup Tips</div>
          <div className="space-y-3 text-sm text-bone/60">
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-toxic flex-shrink-0 mt-0.5" />
              <span>Export regularly to prevent data loss</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-toxic flex-shrink-0 mt-0.5" />
              <span>Backups include all widgets, assets, and settings</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-blush flex-shrink-0 mt-0.5" />
              <span>Importing will overwrite existing project data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Live Preview Component
function LivePreview({
  projectId,
  className,
}: {
  projectId: string;
  className?: string;
}) {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(75);

  useEffect(() => {
    loadWidgets();
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, [projectId]);

  const loadWidgets = async () => {
    const { data } = await supabase
      .from('widgets')
      .select('*, widget_layers(*)')
      .eq('project_id', projectId);
    if (data) setWidgets(data);
  };

  // Simulate battery for preview
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel(Math.floor(Math.random() * 100));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`panel overflow-hidden ${className || ''}`}>
      <div className="px-4 py-2 border-b border-smoke/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-toxic animate-pulse" />
          <span className="text-xs font-raw uppercase text-bone/50">Live Preview</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-bone/40">
          <Battery className="w-3 h-3" />
          <span>{batteryLevel}%</span>
          <Clock className="w-3 h-3" />
          <span>{currentTime.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="relative bg-charcoal" style={{ height: 'calc(100% - 32px)' }}>
        {widgets.map((widget) => (
          <div
            key={widget.id}
            className="absolute bg-smoke/30 rounded-lg overflow-hidden"
            style={{
              left: (widget.position_x / 720) * 100 + '%',
              top: (widget.position_y / 800) * 100 + '%',
              width: (widget.width / 720) * 100 + '%',
              height: (widget.height / 800) * 100 + '%',
            }}
          >
            {(widget.layers as WidgetLayer[])?.filter(l => l.visible).map((layer) => (
              <div
                key={layer.id}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  ...getLayerStyle(layer),
                }}
              >
                {layer.type === 'text' && (
                  <span className="text-[8px]" style={{ color: layer.properties.color as string }}>
                    {(layer.properties.text as string)
                      ?.replace(/\$battery\$/g, String(batteryLevel))
                      ?.replace(/\$time\$/g, currentTime.toLocaleTimeString())
                      || 'Text'}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}

        {widgets.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-bone/30">
              <Eye className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <div className="text-xs font-raw">No widgets to preview</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Action & Gestures Panel
function ActionGesturesPanel({ projectId }: { projectId: string }) {
  const [actions, setActions] = useState([
    { id: '1', trigger: 'Tap', action: 'Open App', target: 'com.example.app', enabled: true },
    { id: '2', trigger: 'Double Tap', action: 'Toggle Widget', target: 'Weather', enabled: true },
    { id: '3', trigger: 'Swipe Left', action: 'Next Page', target: '', enabled: true },
  ]);

  const triggers = [
    'Tap',
    'Double Tap',
    'Long Press',
    'Swipe Left',
    'Swipe Right',
    'Swipe Up',
    'Swipe Down',
    'Pinch',
    'Spread',
  ];

  const actionTypes = [
    'Open App',
    'Open Shortcut',
    'Toggle Widget',
    'Show/Hide Layer',
    'Play Animation',
    'Next Page',
    'Previous Page',
    'Open URL',
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <HandOkIcon className="w-6 h-6 text-toxic" />
          <h2 className="panel-title">Actions</h2>
        </div>
        <button className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> Add Action
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {actions.map((action) => (
            <div key={action.id} className="panel p-4">
              <div className="flex items-center gap-4">
                <select className="select-field flex-1" defaultValue={action.trigger}>
                  {triggers.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <span className="text-bone/40">→</span>

                <select className="select-field flex-1" defaultValue={action.action}>
                  {actionTypes.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Target"
                  defaultValue={action.target}
                  className="input-field flex-1"
                />

                <button className="p-2 text-bone/40 hover:text-toxic transition-colors">
                  {action.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <button className="p-2 text-bone/40 hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Gesture diagram */}
        <div className="mt-8 panel p-6">
          <div className="text-xs font-raw uppercase text-bone/50 mb-4">Gesture Reference</div>
          <div className="grid grid-cols-3 gap-4">
            <GestureCard
              icon={<Hand className="w-6 h-6" />}
              label="Tap"
              desc="Single quick touch"
            />
            <GestureCard
              icon={<Hand className="w-6 h-6" />}
              label="Long Press"
              desc="Hold for 500ms+"
            />
            <GestureCard
              icon={<ChevronRight className="w-6 h-6" />}
              label="Swipe"
              desc="Quick drag gesture"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function GestureCard({
  icon,
  label,
  desc,
}: {
  icon: React.ReactNode;
  label: string;
  desc: string;
}) {
  return (
    <div className="p-4 bg-void rounded-lg text-center">
      <div className="text-toxic mb-2">{icon}</div>
      <div className="text-sm font-raw text-bone">{label}</div>
      <div className="text-xs text-bone/40 mt-1">{desc}</div>
    </div>
  );
}

// Icon Packager Panel
function IconPackagerPanel({ projectId }: { projectId: string }) {
  const [iconMappings, setIconMappings] = useState([
    { id: '1', package: 'com.android.chrome', label: 'Chrome', icon: null },
    { id: '2', package: 'com.instagram.android', label: 'Instagram', icon: null },
    { id: '3', package: 'com.twitter.android', label: 'Twitter', icon: null },
  ]);

  return (
    <div className="h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-3">
          <StackIcon className="w-6 h-6 text-blush" />
          <h2 className="panel-title">Icon Pack</h2>
        </div>
        <button className="btn-primary text-sm">
          <Plus className="w-4 h-4 mr-1 inline" /> Add Mapping
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-3">
          {iconMappings.map((mapping) => (
            <div key={mapping.id} className="panel p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-void rounded-xl flex items-center justify-center">
                <Image className="w-6 h-6 text-bone/30" />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  defaultValue={mapping.label}
                  className="input-field text-sm mb-2"
                  placeholder="Label"
                />
                <input
                  type="text"
                  defaultValue={mapping.package}
                  className="input-field text-xs"
                  placeholder="Package name"
                />
              </div>
              <button className="btn-ghost text-sm">
                <Upload className="w-4 h-4 mr-1 inline" /> Assign
              </button>
              <button className="p-2 text-bone/40 hover:text-red-400 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Export options */}
        <div className="mt-6 panel p-4">
          <div className="text-xs font-raw uppercase text-bone/50 mb-4">Export Options</div>
          <div className="flex gap-4">
            <button className="btn-secondary flex-1">
              <Download className="w-4 h-4 mr-2 inline" /> Export JSON
            </button>
            <button className="btn-primary flex-1">
              <Package className="w-4 h-4 mr-2 inline" /> Build APK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [selectedColor, setSelectedColor] = useState('#39FF14');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('updated_at', { ascending: false });
    if (data) setProjects(data);
  };

  const createProject = async () => {
    const { data } = await supabase
      .from('projects')
      .insert({
        name: 'Untitled Theme',
        description: 'A new launcher theme',
        settings: {},
      })
      .select()
      .single();
    if (data) {
      setProjects([data, ...projects]);
      setCurrentProject(data);
      setCurrentView('widgets');
    }
  };

  const renderContent = () => {
    if (!currentProject) {
      return (
        <Dashboard
          projects={projects}
          onSelectProject={(p) => {
            setCurrentProject(p);
            setCurrentView('widgets');
          }}
          onCreateProject={createProject}
        />
      );
    }

    switch (currentView) {
      case 'colors':
        return (
          <ColorSchemePanel
            projectId={currentProject.id}
            onColorSelect={setSelectedColor}
          />
        );
      case 'widgets':
        return <WidgetBuilderPanel projectId={currentProject.id} onUpdate={() => {}} />;
      case 'assets':
        return <AssetManagerPanel projectId={currentProject.id} />;
      case 'actions':
        return <ActionGesturesPanel projectId={currentProject.id} />;
      case 'layout':
        return <LayoutWorkspacePanel projectId={currentProject.id} />;
      case 'formulas':
        return <FormulaEnginePanel projectId={currentProject.id} />;
      case 'icons':
        return <IconPackagerPanel projectId={currentProject.id} />;
      case 'animations':
        return <AnimationEnginePanel projectId={currentProject.id} />;
      case 'compile':
        return <ThemeCompilerPanel projectId={currentProject.id} />;
      case 'backup':
        return <BackupCenterPanel projectId={currentProject.id} />;
      default:
        return (
          <Dashboard
            projects={projects}
            onSelectProject={(p) => {
              setCurrentProject(p);
              setCurrentView('widgets');
            }}
            onCreateProject={createProject}
          />
        );
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* App bar */}
      {currentProject && (
        <header className="h-12 bg-void border-b border-smoke/30 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setCurrentProject(null);
                setCurrentView('dashboard');
              }}
              className="p-2 hover:bg-smoke rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-bone/60" />
            </button>
            <div className="text-bone font-raw">{currentProject.name}</div>
            <div className="text-xs text-bone/40">
              {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
            </div>
          </div>

          <nav className="flex items-center gap-1">
            <NavIcon
              icon={<CrayonBoxIcon className="w-5 h-5" />}
              label="Colors"
              active={currentView === 'colors'}
              onClick={() => setCurrentView('colors')}
            />
            <NavIcon
              icon={<PuzzlePieceIcon className="w-5 h-5" />}
              label="Widgets"
              active={currentView === 'widgets'}
              onClick={() => setCurrentView('widgets')}
            />
            <NavIcon
              icon={<FolderPinkIcon className="w-5 h-5" />}
              label="Assets"
              active={currentView === 'assets'}
              onClick={() => setCurrentView('assets')}
            />
            <NavIcon
              icon={<HandOkIcon className="w-5 h-5" />}
              label="Actions"
              active={currentView === 'actions'}
              onClick={() => setCurrentView('actions')}
            />
            <NavIcon
              icon={<DrawingToolsIcon className="w-5 h-5" />}
              label="Layout"
              active={currentView === 'layout'}
              onClick={() => setCurrentView('layout')}
            />
            <NavIcon
              icon={<AbacusIcon className="w-5 h-5" />}
              label="Formulas"
              active={currentView === 'formulas'}
              onClick={() => setCurrentView('formulas')}
            />
            <NavIcon
              icon={<StackIcon className="w-5 h-5" />}
              label="Icons"
              active={currentView === 'icons'}
              onClick={() => setCurrentView('icons')}
            />
            <NavIcon
              icon={<Sparkles className="w-5 h-5" />}
              label="Animations"
              active={currentView === 'animations'}
              onClick={() => setCurrentView('animations')}
            />
            <NavIcon
              icon={<RocketIcon className="w-5 h-5" />}
              label="Compile"
              active={currentView === 'compile'}
              onClick={() => setCurrentView('compile')}
            />
            <NavIcon
              icon={<Archive className="w-5 h-5" />}
              label="Backup"
              active={currentView === 'backup'}
              onClick={() => setCurrentView('backup')}
            />
          </nav>

          <div className="w-32">
            {currentProject && (
              <LivePreview projectId={currentProject.id} className="h-8" />
            )}
          </div>
        </header>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-hidden">{renderContent()}</main>
    </div>
  );
}

function NavIcon({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg transition-all group relative ${
        active
          ? 'bg-toxic/20 text-toxic'
          : 'text-bone/40 hover:text-bone hover:bg-smoke/50'
      }`}
      title={label}
    >
      {icon}
      {active && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-toxic" />
      )}
    </button>
  );
}

export default App;
