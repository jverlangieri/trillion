import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Layout, 
  Grid3X3, 
  Maximize2, 
  Smartphone, 
  Tablet, 
  Monitor,
  Copy,
  CheckCircle,
  Eye,
  Ruler,
  Box,
  Layers,
  ArrowRight,
  BarChart3,
  DollarSign,
  TrendingUp,
  User,
  Settings
} from 'lucide-react';
import { useState } from 'react';

export function LayoutPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Grid system examples
  const gridExamples = [
    {
      name: '12-Column Grid',
      description: 'Standard 12-column responsive grid system',
      code: 'grid grid-cols-12 gap-4',
      columns: 12
    },
    {
      name: '6-Column Grid',
      description: 'Six equal columns for card layouts',
      code: 'grid grid-cols-6 gap-4',
      columns: 6
    },
    {
      name: '4-Column Grid',
      description: 'Four columns for dashboard widgets',
      code: 'grid grid-cols-4 gap-4',
      columns: 4
    },
    {
      name: '3-Column Grid',
      description: 'Three columns for feature sections',
      code: 'grid grid-cols-3 gap-4',
      columns: 3
    }
  ];

  // Responsive breakpoints
  const breakpoints = [
    { name: 'sm', size: '640px', description: 'Small devices (phones)', class: 'sm:' },
    { name: 'md', size: '768px', description: 'Medium devices (tablets)', class: 'md:' },
    { name: 'lg', size: '1024px', description: 'Large devices (laptops)', class: 'lg:' },
    { name: 'xl', size: '1280px', description: 'Extra large devices (desktops)', class: 'xl:' },
    { name: '2xl', size: '1536px', description: 'Ultra wide screens', class: '2xl:' }
  ];

  // Spacing scale
  const spacingScale = [
    { name: 'xs', value: '0.125rem', pixels: '2px', class: 'space-0.5' },
    { name: 'sm', value: '0.25rem', pixels: '4px', class: 'space-1' },
    { name: 'base', value: '0.5rem', pixels: '8px', class: 'space-2' },
    { name: 'md', value: '0.75rem', pixels: '12px', class: 'space-3' },
    { name: 'lg', value: '1rem', pixels: '16px', class: 'space-4' },
    { name: 'xl', value: '1.25rem', pixels: '20px', class: 'space-5' },
    { name: '2xl', value: '1.5rem', pixels: '24px', class: 'space-6' },
    { name: '3xl', value: '2rem', pixels: '32px', class: 'space-8' },
    { name: '4xl', value: '2.5rem', pixels: '40px', class: 'space-10' },
    { name: '5xl', value: '3rem', pixels: '48px', class: 'space-12' }
  ];

  const GridDemo = ({ columns, code }: { columns: number, code: string }) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <code className="text-sm bg-muted px-2 py-1 rounded font-mono">{code}</code>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(code, code)}
          className="h-8 w-8 p-0"
        >
          {copiedCode === code ? (
            <CheckCircle className="h-4 w-4 text-success" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className={`grid grid-cols-${columns} gap-2`}>
        {Array.from({ length: columns }, (_, i) => (
          <div key={i} className="bg-primary/10 border border-primary/20 rounded p-2 text-center text-xs font-mono">
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Layout className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Layout System</h1>
            <p className="text-muted-foreground font-body">Grid systems, spacing, and responsive layout patterns</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* Grid Systems */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Grid3X3 className="h-5 w-5 mr-2 text-primary" />
              Grid Systems
            </CardTitle>
            <CardDescription className="font-body">
              Flexible grid layouts using Tailwind CSS Grid utilities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {gridExamples.map((grid) => (
                <div key={grid.name} className="space-y-4">
                  <div>
                    <h4 className="font-semibold font-display">{grid.name}</h4>
                    <p className="text-sm text-muted-foreground font-body">{grid.description}</p>
                  </div>
                  <GridDemo columns={grid.columns} code={grid.code} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Responsive Design */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Maximize2 className="h-5 w-5 mr-2 text-primary" />
              Responsive Breakpoints
            </CardTitle>
            <CardDescription className="font-body">
              Mobile-first responsive design breakpoints
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {breakpoints.map((bp) => (
                <div key={bp.name} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {bp.name === 'sm' && <Smartphone className="h-5 w-5 text-primary" />}
                      {bp.name === 'md' && <Tablet className="h-5 w-5 text-primary" />}
                      {(bp.name === 'lg' || bp.name === 'xl' || bp.name === '2xl') && <Monitor className="h-5 w-5 text-primary" />}
                      <h4 className="font-semibold font-display">{bp.name.toUpperCase()}</h4>
                    </div>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{bp.class}</code>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 font-body">{bp.description}</p>
                  <p className="text-sm font-mono text-primary">{bp.size}+</p>
                </div>
              ))}
            </div>
            
            <Separator className="my-6" />
            
            <div className="space-y-4">
              <h4 className="font-semibold font-display">Responsive Grid Example</h4>
              <div className="p-4 bg-muted/30 rounded-lg">
                <code className="text-sm font-mono mb-4 block">
                  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4
                </code>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-primary/10 border border-primary/20 rounded p-4 text-center">
                    <BarChart3 className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm font-medium font-display">Analytics</p>
                  </div>
                  <div className="bg-primary/10 border border-primary/20 rounded p-4 text-center">
                    <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm font-medium font-display">Revenue</p>
                  </div>
                  <div className="bg-primary/10 border border-primary/20 rounded p-4 text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm font-medium font-display">Growth</p>
                  </div>
                  <div className="bg-primary/10 border border-primary/20 rounded p-4 text-center">
                    <User className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm font-medium font-display">Users</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Spacing System */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Ruler className="h-5 w-5 mr-2 text-primary" />
              Spacing System
            </CardTitle>
            <CardDescription className="font-body">
              Consistent 8px-based spacing scale for margins, padding, and gaps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4 font-display">Spacing Scale</h4>
                  <div className="space-y-3">
                    {spacingScale.map((space) => (
                      <div key={space.name} className="flex items-center justify-between p-3 border border-border rounded">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="bg-primary rounded"
                            style={{ width: space.pixels, height: space.pixels }}
                          />
                          <div>
                            <p className="font-medium font-display">{space.name}</p>
                            <p className="text-xs text-muted-foreground font-mono">{space.pixels}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <code className="text-xs bg-muted px-2 py-1 rounded">{space.class}</code>
                          <p className="text-xs text-muted-foreground mt-1">{space.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4 font-display">Spacing Examples</h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h5 className="text-sm font-medium mb-2 font-display">Padding (p-4)</h5>
                      <div className="bg-primary/10 border border-primary/20 rounded p-4">
                        <div className="bg-background border border-border rounded p-2 text-center text-sm">
                          Content with 16px padding
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h5 className="text-sm font-medium mb-2 font-display">Margin (m-4)</h5>
                      <div className="bg-primary/10 border border-primary/20 rounded p-2">
                        <div className="bg-background border border-border rounded m-4 p-2 text-center text-sm">
                          Content with 16px margin
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h5 className="text-sm font-medium mb-2 font-display">Gap (gap-4)</h5>
                      <div className="flex gap-4">
                        <div className="flex-1 bg-primary/10 border border-primary/20 rounded p-2 text-center text-sm">
                          Item 1
                        </div>
                        <div className="flex-1 bg-primary/10 border border-primary/20 rounded p-2 text-center text-sm">
                          Item 2
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Layout Patterns */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Layers className="h-5 w-5 mr-2 text-primary" />
              Common Layout Patterns
            </CardTitle>
            <CardDescription className="font-body">
              Pre-built layout patterns for trading applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Dashboard Layout */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Dashboard Layout</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono mb-4 block">
                    grid grid-cols-1 lg:grid-cols-4 gap-6
                  </code>
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-3 space-y-4">
                      <div className="bg-background border border-border rounded-lg p-4">
                        <h5 className="font-medium mb-2 font-display">Main Chart</h5>
                        <div className="h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded flex items-center justify-center">
                          <BarChart3 className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-background border border-border rounded-lg p-4">
                          <h6 className="text-sm font-medium mb-1 font-display">Portfolio Value</h6>
                          <p className="text-2xl font-bold text-primary">$25,430</p>
                        </div>
                        <div className="bg-background border border-border rounded-lg p-4">
                          <h6 className="text-sm font-medium mb-1 font-display">Today's P&L</h6>
                          <p className="text-2xl font-bold text-success">+$1,234</p>
                        </div>
                        <div className="bg-background border border-border rounded-lg p-4">
                          <h6 className="text-sm font-medium mb-1 font-display">Total Return</h6>
                          <p className="text-2xl font-bold text-success">+12.5%</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-background border border-border rounded-lg p-4">
                        <h5 className="font-medium mb-3 font-display">Watchlist</h5>
                        <div className="space-y-2">
                          {['AAPL', 'GOOGL', 'MSFT', 'TSLA'].map((stock) => (
                            <div key={stock} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                              <span className="font-medium font-display">{stock}</span>
                              <span className="text-success text-sm">+2.3%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-background border border-border rounded-lg p-4">
                        <h5 className="font-medium mb-3 font-display">Quick Actions</h5>
                        <div className="space-y-2">
                          <Button size="sm" className="w-full">Buy Order</Button>
                          <Button size="sm" variant="outline" className="w-full">Sell Order</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Card Grid Layout */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Card Grid Layout</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono mb-4 block">
                    grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6
                  </code>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[
                      { title: 'Stock Analysis', icon: BarChart3, value: '15 Reports' },
                      { title: 'Portfolio Performance', icon: TrendingUp, value: '+12.5%' },
                      { title: 'Active Positions', icon: DollarSign, value: '8 Positions' },
                      { title: 'Account Settings', icon: Settings, value: 'Manage' },
                      { title: 'Market News', icon: Eye, value: '24 Articles' },
                      { title: 'Trading History', icon: Box, value: '156 Trades' }
                    ].map((item, index) => (
                      <div key={index} className="bg-background border border-border rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                            <item.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h5 className="font-medium font-display">{item.title}</h5>
                            <p className="text-sm text-muted-foreground font-body">{item.value}</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full">
                          View Details
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Sidebar Layout */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Sidebar Layout</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono mb-4 block">
                    flex flex-col lg:flex-row gap-6
                  </code>
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="lg:w-64 bg-background border border-border rounded-lg p-4">
                      <h5 className="font-medium mb-3 font-display">Navigation</h5>
                      <nav className="space-y-2">
                        {['Dashboard', 'Portfolio', 'Trading', 'Analytics', 'Settings'].map((item) => (
                          <a key={item} href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted transition-colors font-body">
                            {item}
                          </a>
                        ))}
                      </nav>
                    </div>
                    <div className="flex-1 bg-background border border-border rounded-lg p-4">
                      <h5 className="font-medium mb-3 font-display">Main Content</h5>
                      <div className="h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded flex items-center justify-center">
                        <p className="text-muted-foreground font-body">Content area with flexible width</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Container Sizes */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Box className="h-5 w-5 mr-2 text-primary" />
              Container Sizes
            </CardTitle>
            <CardDescription className="font-body">
              Responsive container utilities for content width management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 font-display">Container Classes</h4>
                  <div className="space-y-3">
                    {[
                      { class: 'container', description: 'Responsive container with max-width' },
                      { class: 'max-w-sm', description: 'Max width 384px (24rem)' },
                      { class: 'max-w-md', description: 'Max width 448px (28rem)' },
                      { class: 'max-w-lg', description: 'Max width 512px (32rem)' },
                      { class: 'max-w-xl', description: 'Max width 576px (36rem)' },
                      { class: 'max-w-2xl', description: 'Max width 672px (42rem)' },
                      { class: 'max-w-4xl', description: 'Max width 896px (56rem)' },
                      { class: 'max-w-6xl', description: 'Max width 1152px (72rem)' }
                    ].map((container) => (
                      <div key={container.class} className="flex items-center justify-between p-3 border border-border rounded">
                        <div>
                          <code className="text-sm bg-muted px-2 py-1 rounded font-mono">{container.class}</code>
                          <p className="text-xs text-muted-foreground mt-1 font-body">{container.description}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(container.class, container.class)}
                          className="h-8 w-8 p-0"
                        >
                          {copiedCode === container.class ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 font-display">Container Example</h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono mb-3 block">container mx-auto px-4</code>
                      <div className="container mx-auto px-4 bg-primary/10 border border-primary/20 rounded p-4">
                        <p className="text-center text-sm font-body">
                          Responsive container with automatic horizontal margins
                        </p>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono mb-3 block">max-w-4xl mx-auto</code>
                      <div className="max-w-4xl mx-auto bg-primary/10 border border-primary/20 rounded p-4">
                        <p className="text-center text-sm font-body">
                          Fixed max-width container (896px)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}