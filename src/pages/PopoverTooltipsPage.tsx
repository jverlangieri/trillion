import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { 
  MessageSquare, 
  Info, 
  HelpCircle, 
  Settings, 
  User, 
  Calendar,
  Copy,
  CheckCircle,
  Eye,
  AlertCircle,
  TrendingUp,
  DollarSign,
  BarChart3,
  Clock,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ChevronDown,
  Plus,
  Filter,
  Search,
  Bell,
  Star,
  Heart,
  Share,
  Download,
  Edit,
  Trash2,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Target
} from 'lucide-react';
import { useState } from 'react';

export function PopoverTooltipsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Tooltip positioning examples
  const positioningExamples = [
    {
      position: 'top',
      description: 'Default position - appears above the trigger',
      icon: ArrowUp,
      side: 'top' as const
    },
    {
      position: 'bottom',
      description: 'Appears below the trigger element',
      icon: ArrowDown,
      side: 'bottom' as const
    },
    {
      position: 'left',
      description: 'Appears to the left of the trigger',
      icon: ArrowLeft,
      side: 'left' as const
    },
    {
      position: 'right',
      description: 'Appears to the right of the trigger',
      icon: ArrowRight,
      side: 'right' as const
    }
  ];

  // Tooltip examples based on mTrade style guide
  const tooltipExamples = [
    {
      category: 'Basic Tooltips',
      description: 'Simple informational tooltips for UI elements',
      examples: [
        { trigger: 'Info Icon', content: 'Additional information about this feature', icon: Info },
        { trigger: 'Help Icon', content: 'Click for help documentation', icon: HelpCircle },
        { trigger: 'Settings', content: 'Open account settings', icon: Settings },
        { trigger: 'User Profile', content: 'View your profile', icon: User },
      ]
    },
    {
      category: 'Trading Tooltips',
      description: 'Financial and trading-specific tooltip content',
      examples: [
        { trigger: 'Price Chart', content: 'Real-time price data with 15-minute delay', icon: BarChart3 },
        { trigger: 'Portfolio Value', content: 'Total portfolio value including unrealized gains', icon: DollarSign },
        { trigger: 'Performance', content: 'Year-to-date performance vs benchmark', icon: TrendingUp },
        { trigger: 'Market Hours', content: 'Market closes at 4:00 PM EST', icon: Clock },
      ]
    },
    {
      category: 'Action Tooltips',
      description: 'Tooltips for interactive elements and actions',
      examples: [
        { trigger: 'Copy', content: 'Copy to clipboard', icon: Copy },
        { trigger: 'Share', content: 'Share this analysis', icon: Share },
        { trigger: 'Download', content: 'Download report as PDF', icon: Download },
        { trigger: 'Edit', content: 'Edit watchlist', icon: Edit },
      ]
    }
  ];

  // Popover examples
  const popoverExamples = [
    {
      title: 'User Menu',
      description: 'Account actions and profile options',
      trigger: 'User Account',
      content: (
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium font-display">John Trader</p>
              <p className="text-sm text-muted-foreground font-body">john@example.com</p>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <User className="h-4 w-4 mr-2" />
              Profile Settings
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Account Settings
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <HelpCircle className="h-4 w-4 mr-2" />
              Help & Support
            </Button>
          </div>
        </div>
      )
    },
    {
      title: 'Quick Actions',
      description: 'Trading actions and shortcuts',
      trigger: 'Actions Menu',
      content: (
        <div className="space-y-3">
          <h4 className="font-medium font-display">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button size="sm" className="btn-primary">
              <Plus className="h-4 w-4 mr-1" />
              Buy
            </Button>
            <Button size="sm" variant="outline">
              <Trash2 className="h-4 w-4 mr-1" />
              Sell
            </Button>
            <Button size="sm" variant="outline">
              <Star className="h-4 w-4 mr-1" />
              Watch
            </Button>
            <Button size="sm" variant="outline">
              <Bell className="h-4 w-4 mr-1" />
              Alert
            </Button>
          </div>
          <Separator />
          <div className="space-y-2">
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <BarChart3 className="h-4 w-4 mr-2" />
              View Analysis
            </Button>
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <ExternalLink className="h-4 w-4 mr-2" />
              Company Info
            </Button>
          </div>
        </div>
      )
    },
    {
      title: 'Filter Options',
      description: 'Advanced filtering and search options',
      trigger: 'Filter Menu',
      content: (
        <div className="space-y-4">
          <h4 className="font-medium font-display">Filter Positions</h4>
          <div className="space-y-3">
            <div>
              <Label htmlFor="symbol" className="text-sm font-medium font-body">Symbol</Label>
              <Input id="symbol" placeholder="Enter symbol..." className="mt-1" />
            </div>
            <div>
              <Label htmlFor="sector" className="text-sm font-medium font-body">Sector</Label>
              <Button variant="outline" className="w-full justify-between mt-1">
                All Sectors
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <Label className="text-sm font-medium font-body">Performance</Label>
              <div className="flex space-x-2 mt-1">
                <Button size="sm" variant="outline" className="flex-1">Gainers</Button>
                <Button size="sm" variant="outline" className="flex-1">Losers</Button>
              </div>
            </div>
          </div>
          <div className="flex space-x-2 pt-2">
            <Button size="sm" className="flex-1">Apply</Button>
            <Button size="sm" variant="outline" className="flex-1">Reset</Button>
          </div>
        </div>
      )
    }
  ];

  // Hover card examples
  const hoverCardExamples = [
    {
      title: 'Stock Information',
      trigger: 'AAPL',
      content: (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold font-display">Apple Inc.</h4>
              <p className="text-sm text-muted-foreground font-body">NASDAQ: AAPL</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold font-display">$150.25</p>
              <p className="text-sm text-success">+2.34 (+1.58%)</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground font-body">Market Cap</p>
              <p className="font-medium font-display">$2.45T</p>
            </div>
            <div>
              <p className="text-muted-foreground font-body">P/E Ratio</p>
              <p className="font-medium font-display">28.5</p>
            </div>
            <div>
              <p className="text-muted-foreground font-body">52W High</p>
              <p className="font-medium font-display">$198.23</p>
            </div>
            <div>
              <p className="text-muted-foreground font-body">52W Low</p>
              <p className="font-medium font-display">$124.17</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'User Profile',
      trigger: '@johntrader',
      content: (
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold font-display">John Trader</h4>
              <p className="text-sm text-muted-foreground font-body">Professional Trader</p>
            </div>
          </div>
          <p className="text-sm font-body">
            Experienced equity trader specializing in tech stocks and options strategies.
          </p>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground font-body">New York, NY</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground font-body">Joined 2019</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button size="sm" className="flex-1">Follow</Button>
            <Button size="sm" variant="outline">
              <Mail className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )
    }
  ];

  const TooltipExample = ({ example, category }: { example: any, category: string }) => {
    const IconComponent = example.icon;
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <IconComponent className="h-4 w-4" />
              <span>{example.trigger}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="font-body">{example.content}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  const TooltipPositionExample = ({ position, description, icon: IconComponent, side }: { position: string, description: string, icon: any, side: 'top' | 'bottom' | 'left' | 'right' }) => (
    <div className="text-center space-y-3">
      <h5 className="font-medium font-display capitalize">{position}</h5>
      <div className="tooltip-demo-container">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <IconComponent className="h-4 w-4" />
                <span>Hover me</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              <p className="font-body">Tooltip on {position}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <p className="text-xs text-muted-foreground font-body">{description}</p>
    </div>
  );

  const PopoverExample = ({ example }: { example: any }) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="flex items-center space-x-2">
          <span>{example.trigger}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        {example.content}
      </PopoverContent>
    </Popover>
  );

  const HoverCardExample = ({ example }: { example: any }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" className="p-0 h-auto font-medium text-primary">
          {example.trigger}
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        {example.content}
      </HoverCardContent>
    </HoverCard>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <MessageSquare className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Popovers & Tooltips</h1>
            <p className="text-muted-foreground font-body">Interactive overlays for additional information and actions</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* Overview */}
      <section>
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Info className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Tooltips</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Brief, contextual information that appears on hover or focus
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Popovers</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Rich content overlays triggered by click or interaction
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Hover Cards</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Detailed preview cards that appear on hover with rich content
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tooltip Positioning */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Target className="h-5 w-5 mr-2 text-primary" />
              Tooltip Positioning
            </CardTitle>
            <CardDescription className="font-body">
              Tooltips can be positioned in four directions relative to their trigger element
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {positioningExamples.map((example) => (
                    <TooltipPositionExample 
                      key={example.position}
                      position={example.position}
                      description={example.description}
                      icon={example.icon}
                      side={example.side}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Positioning Implementation</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Top Position (Default)</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<TooltipContent>
  <p>Tooltip content</p>
</TooltipContent>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">
                      Default positioning - appears above the trigger
                    </p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Custom Position</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<TooltipContent side="bottom">
  <p>Tooltip content</p>
</TooltipContent>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">
                      Use side prop: "top" | "bottom" | "left" | "right"
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                  <h4 className="font-semibold font-display text-blue-900">Accessibility Note</h4>
                </div>
                <p className="text-sm text-blue-800 font-body">
                  The tooltip background color has been set to <code className="bg-blue-100 px-1 rounded">#191919</code> for better contrast 
                  with white text, ensuring WCAG compliance for small text sizes. This provides a contrast ratio of 15.3:1, 
                  exceeding the AAA standard requirement of 7:1.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tooltips */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Info className="h-5 w-5 mr-2 text-primary" />
              Tooltips
            </CardTitle>
            <CardDescription className="font-body">
              Contextual information that appears on hover or focus
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {tooltipExamples.map((category) => (
                <div key={category.category}>
                  <h4 className="font-semibold mb-4 font-display">{category.category}</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-body">{category.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {category.examples.map((example) => (
                      <TooltipExample 
                        key={example.trigger} 
                        example={example} 
                        category={category.category}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-8" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Tooltip Implementation</h4>
              <div className="p-4 bg-muted/30 rounded-lg">
                <code className="text-sm font-mono block mb-4">
                  {`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">
        <Info className="h-4 w-4 mr-2" />
        Hover me
      </Button>
    </TooltipTrigger>
    <TooltipContent side="bottom">
      <p>This is a helpful tooltip</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`}
                </code>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground font-body">Basic tooltip with custom positioning</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">
        <Info className="h-4 w-4 mr-2" />
        Hover me
      </Button>
    </TooltipTrigger>
    <TooltipContent side="bottom">
      <p>This is a helpful tooltip</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`, 'tooltip-code')}
                  >
                    {copiedCode === 'tooltip-code' ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Popovers */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <MessageSquare className="h-5 w-5 mr-2 text-primary" />
              Popovers
            </CardTitle>
            <CardDescription className="font-body">
              Rich content overlays for complex interactions and forms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popoverExamples.map((example) => (
                  <div key={example.title} className="space-y-3">
                    <div>
                      <h4 className="font-semibold font-display">{example.title}</h4>
                      <p className="text-sm text-muted-foreground font-body">{example.description}</p>
                    </div>
                    <PopoverExample example={example} />
                  </div>
                ))}
              </div>

              <Separator className="my-8" />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Popover Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">
      Open Menu
      <ChevronDown className="h-4 w-4 ml-2" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="space-y-3">
      <h4 className="font-medium">Quick Actions</h4>
      <div className="space-y-2">
        <Button size="sm" className="w-full">Action 1</Button>
        <Button size="sm" variant="outline" className="w-full">Action 2</Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic popover with actions</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">
      Open Menu
      <ChevronDown className="h-4 w-4 ml-2" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="space-y-3">
      <h4 className="font-medium">Quick Actions</h4>
      <div className="space-y-2">
        <Button size="sm" className="w-full">Action 1</Button>
        <Button size="sm" variant="outline" className="w-full">Action 2</Button>
      </div>
    </div>
  </PopoverContent>
</Popover>`, 'popover-code')}
                    >
                      {copiedCode === 'popover-code' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Hover Cards */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Hover Cards
            </CardTitle>
            <CardDescription className="font-body">
              Rich preview cards that appear on hover with detailed information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interactive Examples</h4>
                <p className="text-sm text-muted-foreground font-body">
                  Hover over the links below to see detailed information cards
                </p>
                <div className="space-y-3">
                  {hoverCardExamples.map((example) => (
                    <div key={example.title} className="flex items-center space-x-4">
                      <span className="text-sm text-muted-foreground font-body w-32">{example.title}:</span>
                      <HoverCardExample example={example} />
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-8" />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Hover Card Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="link" className="p-0 h-auto">
      @username
    </Button>
  </HoverCardTrigger>
  <HoverCardContent className="w-80">
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <Avatar>
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-semibold">User Name</h4>
          <p className="text-sm text-muted-foreground">@username</p>
        </div>
      </div>
      <p className="text-sm">User bio and additional information...</p>
    </div>
  </HoverCardContent>
</HoverCard>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">User profile hover card</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="link" className="p-0 h-auto">
      @username
    </Button>
  </HoverCardTrigger>
  <HoverCardContent className="w-80">
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <Avatar>
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-semibold">User Name</h4>
          <p className="text-sm text-muted-foreground">@username</p>
        </div>
      </div>
      <p className="text-sm">User bio and additional information...</p>
    </div>
  </HoverCardContent>
</HoverCard>`, 'hovercard-code')}
                    >
                      {copiedCode === 'hovercard-code' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trading Context Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Trading Context Examples
            </CardTitle>
            <CardDescription className="font-body">
              Real-world usage in trading interfaces and financial applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Trading Dashboard Example */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Trading Dashboard</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Portfolio Value</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent side="left">
                              <p className="font-body">Total value including cash and positions</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <p className="text-2xl font-bold font-display">$25,430.50</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Day's P&L</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent side="bottom">
                              <p className="font-body">Profit/Loss for current trading session</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <p className="text-2xl font-bold text-success font-display">+$1,234.56</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Actions</span>
                      </div>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button className="w-full">
                            Quick Trade
                            <ChevronDown className="h-4 w-4 ml-2" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64">
                          <div className="space-y-3">
                            <h4 className="font-medium font-display">Quick Actions</h4>
                            <div className="space-y-2">
                              <Button size="sm" className="w-full btn-primary">
                                <Plus className="h-4 w-4 mr-2" />
                                Buy Order
                              </Button>
                              <Button size="sm" variant="outline" className="w-full">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Sell Order
                              </Button>
                              <Button size="sm" variant="outline" className="w-full">
                                <Star className="h-4 w-4 mr-2" />
                                Add to Watchlist
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Stock List Example */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Stock Watchlist</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="space-y-4">
                    {[
                      { symbol: 'AAPL', name: 'Apple Inc.', price: '$150.25', change: '+2.34', percent: '+1.58%' },
                      { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$2,845.67', change: '-15.23', percent: '-0.53%' },
                      { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$342.89', change: '+5.67', percent: '+1.68%' },
                    ].map((stock) => (
                      <div key={stock.symbol} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <HoverCard>
                            <HoverCardTrigger asChild>
                              <Button variant="link" className="p-0 h-auto font-semibold text-primary font-display">
                                {stock.symbol}
                              </Button>
                            </HoverCardTrigger>
                            <HoverCardContent className="w-80">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-semibold font-display">{stock.name}</h4>
                                    <p className="text-sm text-muted-foreground font-body">NASDAQ: {stock.symbol}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-lg font-bold font-display">{stock.price}</p>
                                    <p className={`text-sm ${stock.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                                      {stock.change} ({stock.percent})
                                    </p>
                                  </div>
                                </div>
                                <Separator />
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                  <div>
                                    <p className="text-muted-foreground font-body">Market Cap</p>
                                    <p className="font-medium font-display">$2.45T</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground font-body">P/E Ratio</p>
                                    <p className="font-medium font-display">28.5</p>
                                  </div>
                                </div>
                              </div>
                            </HoverCardContent>
                          </HoverCard>
                          <span className="text-sm text-muted-foreground font-body">{stock.name}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-semibold font-display">{stock.price}</p>
                            <p className={`text-sm ${stock.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                              {stock.change} ({stock.percent})
                            </p>
                          </div>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48">
                              <div className="space-y-2">
                                <Button variant="ghost" size="sm" className="w-full justify-start">
                                  <BarChart3 className="h-4 w-4 mr-2" />
                                  View Chart
                                </Button>
                                <Button variant="ghost" size="sm" className="w-full justify-start">
                                  <Plus className="h-4 w-4 mr-2" />
                                  Buy
                                </Button>
                                <Button variant="ghost" size="sm" className="w-full justify-start">
                                  <Bell className="h-4 w-4 mr-2" />
                                  Set Alert
                                </Button>
                                <Button variant="ghost" size="sm" className="w-full justify-start">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Best Practices */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <AlertCircle className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective use of popovers and tooltips
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Tooltips</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep content brief and informative</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use for supplementary information only</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure they don't interfere with interactions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Position appropriately to avoid screen edges</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use high contrast colors for accessibility</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Popovers</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use for complex interactions and forms</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include clear close mechanisms</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Maintain focus management for accessibility</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Size appropriately for content</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Consider mobile responsiveness</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}