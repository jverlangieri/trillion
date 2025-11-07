import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Type, 
  Copy, 
  CheckCircle,
  Eye,
  FileText
} from 'lucide-react';
import { useState } from 'react';

export function TypographyPage() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Typography scale from Figma using Poppins and Roboto
  const typeScale = [
    { 
      name: 'Display Large', 
      size: '57px', 
      lineHeight: '64px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[57px] leading-[64px] font-normal font-display',
      usage: 'Hero headlines, major page titles',
      example: 'Portfolio Overview'
    },
    { 
      name: 'Display Medium', 
      size: '45px', 
      lineHeight: '52px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[45px] leading-[52px] font-normal font-display',
      usage: 'Section headers, important announcements',
      example: 'Market Analysis'
    },
    { 
      name: 'Display Small', 
      size: '36px', 
      lineHeight: '44px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[36px] leading-[44px] font-normal font-display',
      usage: 'Card titles, modal headers',
      example: 'Trading Dashboard'
    },
    { 
      name: 'Headline Large', 
      size: '32px', 
      lineHeight: '40px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[32px] leading-[40px] font-normal font-display',
      usage: 'Page sections, widget headers',
      example: 'Recent Transactions'
    },
    { 
      name: 'Headline Medium', 
      size: '28px', 
      lineHeight: '36px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[28px] leading-[36px] font-normal font-display',
      usage: 'Subsection headers',
      example: 'Account Summary'
    },
    { 
      name: 'Headline Small', 
      size: '24px', 
      lineHeight: '32px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[24px] leading-[32px] font-normal font-display',
      usage: 'Component headers, form sections',
      example: 'Order Details'
    },
    { 
      name: 'Title Large', 
      size: '22px', 
      lineHeight: '28px', 
      weight: '400',
      font: 'Poppins',
      className: 'text-[22px] leading-[28px] font-normal font-display',
      usage: 'Card titles, dialog headers',
      example: 'Stock Information'
    },
    { 
      name: 'Title Medium', 
      size: '16px', 
      lineHeight: '24px', 
      weight: '500',
      font: 'Poppins',
      className: 'text-[16px] leading-[24px] font-medium font-display',
      usage: 'List headers, table headers',
      example: 'Position Size'
    },
    { 
      name: 'Title Small', 
      size: '14px', 
      lineHeight: '20px', 
      weight: '500',
      font: 'Poppins',
      className: 'text-[14px] leading-[20px] font-medium font-display',
      usage: 'Button text, navigation items',
      example: 'Buy Order'
    },
    { 
      name: 'Label Large', 
      size: '14px', 
      lineHeight: '20px', 
      weight: '500',
      font: 'Roboto',
      className: 'text-[14px] leading-[20px] font-medium font-body',
      usage: 'Form labels, important metadata',
      example: 'Current Price'
    },
    { 
      name: 'Label Medium', 
      size: '12px', 
      lineHeight: '16px', 
      weight: '500',
      font: 'Roboto',
      className: 'text-[12px] leading-[16px] font-medium font-body',
      usage: 'Secondary labels, badges',
      example: 'Last Updated'
    },
    { 
      name: 'Label Small', 
      size: '11px', 
      lineHeight: '16px', 
      weight: '500',
      font: 'Roboto',
      className: 'text-[11px] leading-[16px] font-medium font-body',
      usage: 'Captions, fine print',
      example: 'Terms Apply'
    },
    { 
      name: 'Body Large', 
      size: '16px', 
      lineHeight: '24px', 
      weight: '400',
      font: 'Roboto',
      className: 'text-[16px] leading-[24px] font-normal font-body',
      usage: 'Main content, descriptions',
      example: 'Your portfolio has increased by 12.5% this month.'
    },
    { 
      name: 'Body Medium', 
      size: '14px', 
      lineHeight: '20px', 
      weight: '400',
      font: 'Roboto',
      className: 'text-[14px] leading-[20px] font-normal font-body',
      usage: 'Secondary content, help text',
      example: 'Market data delayed by 15 minutes.'
    },
    { 
      name: 'Body Small', 
      size: '12px', 
      lineHeight: '16px', 
      weight: '400',
      font: 'Roboto',
      className: 'text-[12px] leading-[16px] font-normal font-body',
      usage: 'Footnotes, disclaimers',
      example: 'Past performance does not guarantee future results.'
    }
  ];

  const fontWeights = [
    { name: 'Light', weight: '300', class: 'font-light', usage: 'Subtle text, large displays' },
    { name: 'Regular', weight: '400', class: 'font-normal', usage: 'Body text, most content' },
    { name: 'Medium', weight: '500', class: 'font-medium', usage: 'Labels, emphasis' },
    { name: 'Semibold', weight: '600', class: 'font-semibold', usage: 'Headings, important text' },
    { name: 'Bold', weight: '700', class: 'font-bold', usage: 'Strong emphasis, prices' },
  ];

  const TypeExample = ({ type }: { type: any }) => (
    <div className="group border border-border rounded-lg p-6 hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-sm text-foreground font-display">{type.name}</h4>
          <p className="text-xs text-muted-foreground mt-1 font-body">{type.usage}</p>
          <p className="text-xs text-primary mt-1 font-body">{type.font}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(type.className, type.name)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {copiedText === type.name ? (
              <CheckCircle className="h-4 w-4 text-success" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
      
      <div className={`${type.className} text-foreground mb-4`}>
        {type.example}
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground font-body">
        <div>
          <span className="font-medium">Size:</span> {type.size}
        </div>
        <div>
          <span className="font-medium">Line Height:</span> {type.lineHeight}
        </div>
        <div>
          <span className="font-medium">Weight:</span> {type.weight}
        </div>
      </div>
      
      <div className="mt-3">
        <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
          {type.className}
        </code>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Type className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Typography</h1>
            <p className="text-muted-foreground font-body">Professional typography system using Poppins and Roboto</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* Font Families */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Font Families
            </CardTitle>
            <CardDescription className="font-body">Google Fonts used in the mTrade platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Poppins */}
              <div className="p-6 bg-muted/30 rounded-lg">
                <div className="text-4xl font-display font-normal mb-4 text-foreground">
                  Poppins
                </div>
                <p className="text-muted-foreground mb-4 font-body">
                  Poppins is used for headings, titles, and display text. It's a geometric sans-serif 
                  that provides excellent readability and a modern, professional appearance.
                </p>
                <div className="space-y-3">
                  <div className="font-display">
                    <p className="font-light text-2xl mb-1">Light 300</p>
                    <p className="font-normal text-2xl mb-1">Regular 400</p>
                    <p className="font-medium text-2xl mb-1">Medium 500</p>
                    <p className="font-semibold text-2xl mb-1">Semibold 600</p>
                    <p className="font-bold text-2xl">Bold 700</p>
                  </div>
                </div>
                <div className="mt-4">
                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                    font-family: 'Poppins', system-ui, sans-serif
                  </code>
                </div>
              </div>

              {/* Roboto */}
              <div className="p-6 bg-muted/30 rounded-lg">
                <div className="text-4xl font-body font-normal mb-4 text-foreground">
                  Roboto
                </div>
                <p className="text-muted-foreground mb-4 font-body">
                  Roboto is used for body text, labels, and UI elements. It offers excellent 
                  legibility at small sizes and maintains readability across different screen densities.
                </p>
                <div className="space-y-3">
                  <div className="font-body">
                    <p className="font-light text-2xl mb-1">Light 300</p>
                    <p className="font-normal text-2xl mb-1">Regular 400</p>
                    <p className="font-medium text-2xl mb-1">Medium 500</p>
                    <p className="font-bold text-2xl">Bold 700</p>
                  </div>
                </div>
                <div className="mt-4">
                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                    font-family: 'Roboto', system-ui, sans-serif
                  </code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Font Weights */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Font Weights</CardTitle>
            <CardDescription className="font-body">Available font weights and their usage guidelines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fontWeights.map((weight) => (
                <div key={weight.name} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold font-display">{weight.name}</h4>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{weight.class}</code>
                  </div>
                  <div className={`text-2xl ${weight.class} mb-2 text-foreground font-display`}>
                    Trading Dashboard
                  </div>
                  <div className={`text-lg ${weight.class} mb-3 text-foreground font-body`}>
                    Portfolio Balance
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 font-body">{weight.usage}</p>
                  <div className="text-xs text-muted-foreground font-body">
                    Font Weight: {weight.weight}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Type Scale */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Type Scale
            </CardTitle>
            <CardDescription className="font-body">
              Complete typography scale with sizes, line heights, and usage guidelines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {typeScale.map((type) => (
                <TypeExample key={type.name} type={type} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Typography in Context */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Typography in Trading Context</CardTitle>
            <CardDescription className="font-body">Real-world examples of typography usage in trading interfaces</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Trading Card Example */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Stock Card Example</h4>
                <div className="bg-muted/30 p-6 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-[22px] leading-[28px] font-normal font-display text-foreground">AAPL</div>
                    <div className="px-3 py-1 text-[12px] leading-[16px] font-medium font-body text-white rounded-full" style={{ backgroundColor: '#00A82D' }}>
                      +2.34%
                    </div>
                  </div>
                  <div className="text-[36px] leading-[44px] font-bold font-display text-foreground mb-4">$150.25</div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-[12px] leading-[16px] font-medium font-body text-muted-foreground">Day's Range</div>
                      <div className="text-[14px] leading-[20px] font-medium font-body text-foreground">$148.50 - $151.20</div>
                    </div>
                    <div>
                      <div className="text-[12px] leading-[16px] font-medium font-body text-muted-foreground">Volume</div>
                      <div className="text-[14px] leading-[20px] font-medium font-body text-foreground">2.5M</div>
                    </div>
                  </div>
                  <div className="text-[11px] leading-[16px] font-medium font-body text-muted-foreground">
                    Last updated: 2 minutes ago
                  </div>
                </div>
              </div>

              <Separator />

              {/* Portfolio Summary */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Portfolio Summary</h4>
                <div className="bg-muted/30 p-6 rounded-lg border border-border">
                  <div className="text-[28px] leading-[36px] font-normal font-display text-foreground mb-6">Portfolio Overview</div>
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <div className="text-[12px] leading-[16px] font-medium font-body text-muted-foreground mb-1">Total Value</div>
                      <div className="text-[24px] leading-[32px] font-bold font-display text-foreground">$25,430.50</div>
                    </div>
                    <div>
                      <div className="text-[12px] leading-[16px] font-medium font-body text-muted-foreground mb-1">Today's P&L</div>
                      <div className="text-[24px] leading-[32px] font-bold font-display" style={{ color: '#00A82D' }}>+$1,234.56</div>
                    </div>
                    <div>
                      <div className="text-[12px] leading-[16px] font-medium font-body text-muted-foreground mb-1">Total Return</div>
                      <div className="text-[24px] leading-[32px] font-bold font-display" style={{ color: '#00A82D' }}>+12.5%</div>
                    </div>
                  </div>
                  <div className="text-[14px] leading-[20px] font-normal font-body text-muted-foreground">
                    Your portfolio has outperformed the market by 3.2% this quarter.
                  </div>
                </div>
              </div>

              <Separator />

              {/* Order Form Example */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Order Form</h4>
                <div className="bg-muted/30 p-6 rounded-lg border border-border max-w-md">
                  <div className="text-[22px] leading-[28px] font-normal font-display text-foreground mb-4">Place Order</div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-[14px] leading-[20px] font-medium font-body text-foreground mb-1">Symbol</div>
                      <div className="text-[16px] leading-[24px] font-normal font-body text-foreground">AAPL</div>
                    </div>
                    <div>
                      <div className="text-[14px] leading-[20px] font-medium font-body text-foreground mb-1">Quantity</div>
                      <div className="text-[16px] leading-[24px] font-normal font-body text-foreground">100 shares</div>
                    </div>
                    <div>
                      <div className="text-[14px] leading-[20px] font-medium font-body text-foreground mb-1">Order Type</div>
                      <div className="text-[16px] leading-[24px] font-normal font-body text-foreground">Market Order</div>
                    </div>
                    <div className="pt-2">
                      <Button className="w-full text-[14px] leading-[20px] font-medium font-display">
                        Place Buy Order
                      </Button>
                    </div>
                    <div className="text-[12px] leading-[16px] font-normal font-body text-muted-foreground">
                      Estimated total: $15,025.00
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Font Comparison */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Font Comparison</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                    <h5 className="text-lg font-semibold font-display text-primary mb-3">Poppins (Display)</h5>
                    <div className="space-y-2">
                      <div className="text-2xl font-display font-semibold">Trading Platform</div>
                      <div className="text-lg font-display font-medium">Market Overview</div>
                      <div className="text-base font-display font-normal">Portfolio Summary</div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 font-body">
                      Used for headings, titles, and display elements
                    </p>
                  </div>
                  
                  <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                    <h5 className="text-lg font-semibold font-display" style={{ color: '#00A82D' }}>Roboto (Body)</h5>
                    <div className="space-y-2">
                      <div className="text-base font-body font-medium">Current Price: $150.25</div>
                      <div className="text-sm font-body font-normal">Market data delayed by 15 minutes</div>
                      <div className="text-xs font-body font-normal">Last updated: 2:30 PM EST</div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 font-body">
                      Used for body text, labels, and UI elements
                    </p>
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