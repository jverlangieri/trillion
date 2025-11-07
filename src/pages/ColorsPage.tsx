import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Palette,
  Copy,
  CheckCircle,
  Eye,
  Lightbulb
} from 'lucide-react';
import { useState } from 'react';
import { colorPalette } from '@/lib/colors';

export function ColorsPage() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyToClipboard = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedColor(label);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const ColorSwatch = ({ color, onCopy, section }: { color: any, onCopy: (value: string, label: string) => void, section: string }) => (
    <div className="group relative">
      <div className="h-20 rounded-lg border-2 border-white/20 shadow-lg cursor-pointer transition-transform hover:scale-105"
        style={{ backgroundColor: color.hex }}
        onClick={() => onCopy(color.hex, `${section}-${color.name || color.shade}-hex`)}
      >
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-xs text-muted-foreground">{color.usage}</p>
        <div className="space-y-1">
          <button
            onClick={() => onCopy(color.hex, `${section}-${color.name || color.shade}-hex`)}
            className="flex items-center justify-between w-full text-xs bg-muted hover:bg-muted/80 px-2 py-1 rounded transition-colors"
          >
            <code className="font-mono">{color.hex}</code>
            <Copy className="h-3 w-3" />
          </button>
          <button
            onClick={() => onCopy(color.hsl, `${section}-${color.name || color.shade}-hsl`)}
            className="flex items-center justify-between w-full text-xs bg-muted hover:bg-muted/80 px-2 py-1 rounded transition-colors"
          >
            <code className="font-mono text-xs">{color.hsl}</code>
            <Copy className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  ); 

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Palette className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Colors</h1>
            <p className="text-muted-foreground">mTrade brand colors and design tokens</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* mT-Blue Colors */}
      <section>
        <Card className="card-brand">
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="w-4 h-4 bg-primary rounded mr-2"></div>
              {colorPalette['mt-blue']?.name || 'mT-Blue'}
            </CardTitle>
            <CardDescription>{colorPalette['mt-blue']?.description || 'Primary brand blue colors'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4">
              {colorPalette['mt-blue']?.colors?.map((color) => (
                <ColorSwatch 
                  key={color.shade} 
                  color={color} 
                  onCopy={copyToClipboard}
                  section="blue"
                />
              )) || []}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* mT-Green Colors */}
      <section>
        <Card className="border-2 border-green-200/50 bg-gradient-to-br from-green-50/30 to-green-100/20">
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="w-4 h-4 rounded mr-2 bg-success"></div>
              {colorPalette['mt-green']?.name || colorPalette.green?.name || 'mT-Green'}
            </CardTitle>
            <CardDescription>{colorPalette['mt-green']?.description || colorPalette.green?.description || 'Success and positive states'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4">
              {(colorPalette['mt-green']?.colors || colorPalette.green?.colors || []).map((color) => (
                <ColorSwatch 
                  key={color.shade} 
                  color={color} 
                  onCopy={copyToClipboard}
                  section="green"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Semantic Colors */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="h-5 w-5 mr-2 text-primary" />
              {colorPalette.semantic?.name || 'Semantic Colors'}
            </CardTitle>
            <CardDescription>{colorPalette.semantic?.description || 'Status and feedback colors'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {(colorPalette.semantic?.colors || []).map((color) => (
                <ColorSwatch 
                  key={color.name} 
                  color={color} 
                  onCopy={copyToClipboard}
                  section="semantic"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Neutral Colors */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="w-4 h-4 bg-muted rounded mr-2"></div>
              {colorPalette.neutral?.name || 'Neutral Colors'}
            </CardTitle>
            <CardDescription>{colorPalette.neutral?.description || 'Text, backgrounds, and borders'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4">
              {(colorPalette.neutral?.colors || []).map((color) => (
                <ColorSwatch 
                  key={color.shade} 
                  color={color} 
                  onCopy={copyToClipboard}
                  section="neutral"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Usage Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Color Usage Examples
            </CardTitle>
            <CardDescription>
              See how your brand colors work in real components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold">Buttons & Actions</h4>
                <div className="flex flex-wrap gap-3">
                  <Button className="btn-primary">Primary Action</Button>
                  <Button variant="outline">Secondary</Button>
                  <Button className="btn-accent">Accent</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button className="bg-success hover:bg-success/90 text-success-foreground">mT-Green</Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold">Status Indicators</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-success/10 border border-success/20 rounded-lg">
                    <span className="text-sm">Profitable Trade</span>
                    <span className="px-3 py-1 text-sm font-medium text-success-foreground rounded-full bg-success">+$1,234.56</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <span className="text-sm">Pending Order</span>
                    <span className="status-warning">Pending</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <span className="text-sm">Loss Position</span>
                    <span className="status-error">-$567.89</span>
                  </div>
                </div>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="space-y-4">
              <h4 className="font-semibold">Trading Interface Example</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="card-elevated">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">AAPL</CardTitle>
                      <Badge className="bg-success text-success-foreground">+2.34%</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-2xl font-bold text-gradient">$150.25</div>
                      <div className="flex gap-2">
                        <Button size="sm" className="btn-primary flex-1">Buy</Button>
                        <Button size="sm" variant="outline" className="flex-1">Sell</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="card-elevated">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Portfolio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Total</p>
                          <p className="font-bold">$25,430.50</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">P&L</p>
                          <p className="font-bold text-success">+$1,234.56</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}