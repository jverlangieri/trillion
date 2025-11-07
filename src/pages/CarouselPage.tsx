import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { 
  Image,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  MoreHorizontal,
  Copy,
  CheckCircle,
  Eye,
  Star,
  Heart,
  Bookmark,
  Share,
  Download,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Target,
  Zap,
  Bell,
  Mail,
  Phone,
  MessageSquare,
  Calendar,
  Clock,
  MapPin,
  Globe,
  User,
  Users,
  Settings,
  FileText,
  Video,
  Music,
  Folder,
  Archive,
  Package,
  Truck,
  CreditCard,
  Wallet,
  Shield,
  Lock,
  Key,
  Crown,
  Award,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  HelpCircle,
  RefreshCw,
  RotateCcw,
  Maximize,
  Minimize,
  VolumeX,
  Sun,
  Moon,
  Cloud,
  Smartphone,
  Monitor,
  Tablet,
  Laptop,
  Wifi,
  Battery,
  Volume2,
  Camera,
  Mic,
  Plus,
  Code
} from 'lucide-react';
import { useState, useEffect } from 'react';

export function CarouselPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample data for different carousel types
  const stockData = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.25,
      change: 2.34,
      changePercent: 1.58,
      chart: '/api/placeholder/300/150',
      volume: '2.5M',
      marketCap: '2.45T'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 2845.67,
      change: -15.23,
      changePercent: -0.53,
      chart: '/api/placeholder/300/150',
      volume: '1.2M',
      marketCap: '1.85T'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: 342.89,
      change: 5.67,
      changePercent: 1.68,
      chart: '/api/placeholder/300/150',
      volume: '3.1M',
      marketCap: '2.55T'
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 245.67,
      change: -12.45,
      changePercent: -4.82,
      chart: '/api/placeholder/300/150',
      volume: '8.7M',
      marketCap: '780B'
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 3234.56,
      change: 45.23,
      changePercent: 1.42,
      chart: '/api/placeholder/300/150',
      volume: '2.8M',
      marketCap: '1.65T'
    }
  ];

  const newsData = [
    {
      id: 1,
      title: 'Tech Stocks Rally on Strong Earnings',
      summary: 'Major technology companies report better-than-expected quarterly results, driving market optimism.',
      image: '/api/placeholder/400/200',
      category: 'Market News',
      time: '2 hours ago',
      source: 'Financial Times'
    },
    {
      id: 2,
      title: 'Federal Reserve Signals Rate Stability',
      summary: 'Central bank indicates potential pause in interest rate adjustments amid economic uncertainty.',
      image: '/api/placeholder/400/200',
      category: 'Economic Policy',
      time: '4 hours ago',
      source: 'Reuters'
    },
    {
      id: 3,
      title: 'Cryptocurrency Market Sees Renewed Interest',
      summary: 'Digital assets gain momentum as institutional investors increase their exposure to crypto markets.',
      image: '/api/placeholder/400/200',
      category: 'Cryptocurrency',
      time: '6 hours ago',
      source: 'Bloomberg'
    },
    {
      id: 4,
      title: 'Energy Sector Outlook Remains Positive',
      summary: 'Oil and gas companies benefit from stable commodity prices and increased global demand.',
      image: '/api/placeholder/400/200',
      category: 'Energy',
      time: '8 hours ago',
      source: 'Wall Street Journal'
    }
  ];

  const portfolioData = [
    {
      name: 'Growth Portfolio',
      value: '$125,430',
      change: '+12.5%',
      description: 'High-growth technology and innovation stocks',
      allocation: { stocks: 85, bonds: 10, cash: 5 },
      color: 'bg-gradient-to-br from-blue-500 to-purple-600'
    },
    {
      name: 'Conservative Portfolio',
      value: '$89,250',
      change: '+4.2%',
      description: 'Balanced mix of dividend stocks and bonds',
      allocation: { stocks: 60, bonds: 35, cash: 5 },
      color: 'bg-gradient-to-br from-green-500 to-teal-600'
    },
    {
      name: 'Income Portfolio',
      value: '$67,890',
      change: '+6.8%',
      description: 'Dividend-focused stocks and REITs',
      allocation: { stocks: 70, bonds: 20, cash: 10 },
      color: 'bg-gradient-to-br from-orange-500 to-red-600'
    },
    {
      name: 'International Portfolio',
      value: '$45,670',
      change: '+8.1%',
      description: 'Global diversification across emerging markets',
      allocation: { stocks: 80, bonds: 15, cash: 5 },
      color: 'bg-gradient-to-br from-purple-500 to-pink-600'
    }
  ];

  const featuresData = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Real-time market analysis with AI-powered insights and predictive modeling for better investment decisions.',
      features: ['Real-time data', 'AI insights', 'Predictive models', 'Custom alerts']
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your investments are protected with enterprise-grade security, encryption, and regulatory compliance.',
      features: ['256-bit encryption', 'Two-factor auth', 'SIPC insured', 'Regulatory compliance']
    },
    {
      icon: Smartphone,
      title: 'Mobile Trading',
      description: 'Trade on the go with our award-winning mobile app, featuring intuitive design and powerful tools.',
      features: ['iOS & Android', 'Touch ID/Face ID', 'Push notifications', 'Offline mode']
    },
    {
      icon: Target,
      title: 'Goal-Based Investing',
      description: 'Set and track your financial goals with personalized investment strategies and automated rebalancing.',
      features: ['Goal tracking', 'Auto-rebalancing', 'Tax optimization', 'Progress reports']
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % stockData.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, stockData.length]);

  const StockCard = ({ stock }: { stock: any }) => (
    <div className="p-6 border border-border rounded-lg bg-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold font-display">{stock.symbol}</h3>
          <p className="text-sm text-muted-foreground font-body">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold font-mono">${stock.price.toFixed(2)}</p>
          <div className="flex items-center space-x-1">
            {stock.change >= 0 ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            <span className={`text-sm font-mono ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
              {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>
      <div className="h-32 bg-muted/30 rounded-lg mb-4 flex items-center justify-center">
        <LineChart className="h-8 w-8 text-muted-foreground" />
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground font-body">Volume</p>
          <p className="font-medium font-display">{stock.volume}</p>
        </div>
        <div>
          <p className="text-muted-foreground font-body">Market Cap</p>
          <p className="font-medium font-display">{stock.marketCap}</p>
        </div>
      </div>
    </div>
  );

  const NewsCard = ({ news }: { news: any }) => (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="h-48 bg-muted/30 flex items-center justify-center">
        <Image className="h-12 w-12 text-muted-foreground" />
      </div>
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-2">
          <Badge variant="outline">{news.category}</Badge>
          <span className="text-xs text-muted-foreground font-body">{news.time}</span>
        </div>
        <h3 className="text-lg font-semibold font-display mb-2">{news.title}</h3>
        <p className="text-sm text-muted-foreground font-body mb-4">{news.summary}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-body">{news.source}</span>
          <Button size="sm" variant="outline">
            Read More
            <ExternalLink className="h-3 w-3 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );

  const PortfolioCard = ({ portfolio }: { portfolio: any }) => (
    <div className="relative overflow-hidden rounded-lg">
      <div className={`${portfolio.color} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold font-display">{portfolio.name}</h3>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        <div className="mb-4">
          <p className="text-3xl font-bold font-mono">{portfolio.value}</p>
          <p className="text-sm opacity-90 font-body">{portfolio.change} this year</p>
        </div>
        <p className="text-sm opacity-80 font-body mb-4">{portfolio.description}</p>
        <div className="flex items-center space-x-4 text-xs">
          <div>
            <span className="opacity-80">Stocks: </span>
            <span className="font-medium">{portfolio.allocation.stocks}%</span>
          </div>
          <div>
            <span className="opacity-80">Bonds: </span>
            <span className="font-medium">{portfolio.allocation.bonds}%</span>
          </div>
          <div>
            <span className="opacity-80">Cash: </span>
            <span className="font-medium">{portfolio.allocation.cash}%</span>
          </div>
        </div>
      </div>
    </div>
  );

  const FeatureCard = ({ feature }: { feature: any }) => {
    const IconComponent = feature.icon;
    return (
      <div className="p-6 border border-border rounded-lg bg-card text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4">
          <IconComponent className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold font-display mb-3">{feature.title}</h3>
        <p className="text-muted-foreground font-body mb-4">{feature.description}</p>
        <div className="space-y-2">
          {feature.features.map((item: string, index: number) => (
            <div key={index} className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span className="text-sm font-body">{item}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Image className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Carousels</h1>
            <p className="text-muted-foreground font-body">Interactive content sliders and image galleries</p>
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
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Data Carousels</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Financial data, stocks, and trading information
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Content Sliders</h3>
                <p className="text-sm text-muted-foreground font-body">
                  News articles, reports, and educational content
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <PieChart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Portfolio Views</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Multiple portfolio displays and comparisons
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Feature Highlights</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Product features and service showcases
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic Carousel */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronRight className="h-5 w-5 mr-2 text-primary" />
              Basic Carousel
            </CardTitle>
            <CardDescription className="font-body">
              Simple image and content carousel with navigation controls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4 font-display">Image Gallery Carousel</h4>
                <Carousel className="w-full max-w-xs mx-auto">
                  <CarouselContent>
                    {Array.from({ length: 5 }, (_, index) => (
                      <CarouselItem key={index}>
                        <div className="p-1">
                          <Card>
                            <CardContent className="flex aspect-square items-center justify-center p-6">
                              <div className="text-center">
                                <Image className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                                <span className="text-2xl font-semibold font-display">Image {index + 1}</span>
                                <p className="text-sm text-muted-foreground font-body mt-2">
                                  Sample carousel content
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>

              <div>
                <h4 className="font-semibold mb-4 font-display">Multi-Item Carousel</h4>
                <Carousel
                  opts={{
                    align: "start",
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {Array.from({ length: 8 }, (_, index) => (
                      <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                          <Card>
                            <CardContent className="flex aspect-square items-center justify-center p-6">
                              <div className="text-center">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                                  <span className="text-lg font-bold text-primary font-display">{index + 1}</span>
                                </div>
                                <h4 className="font-semibold font-display">Item {index + 1}</h4>
                                <p className="text-sm text-muted-foreground font-body">Sample content</p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Basic Carousel Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Carousel className="w-full max-w-xs mx-auto">
  <CarouselContent>
    {items.map((item, index) => (
      <CarouselItem key={index}>
        <div className="p-1">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center p-6">
              <span className="text-2xl font-semibold">{item.title}</span>
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>

// Multi-item carousel
<Carousel
  opts={{
    align: "start",
  }}
  className="w-full"
>
  <CarouselContent>
    {items.map((item, index) => (
      <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
        <div className="p-1">
          <Card>
            <CardContent className="p-6">
              {/* Item content */}
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic carousel with single and multi-item layouts</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Carousel className="w-full max-w-xs mx-auto">
  <CarouselContent>
    {items.map((item, index) => (
      <CarouselItem key={index}>
        <div className="p-1">
          <Card>
            <CardContent className="flex aspect-square items-center justify-center p-6">
              <span className="text-2xl font-semibold">{item.title}</span>
            </CardContent>
          </Card>
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`, 'basic-carousel')}
                    >
                      {copiedCode === 'basic-carousel' ? (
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

      {/* Stock Data Carousel */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Stock Data Carousel
            </CardTitle>
            <CardDescription className="font-body">
              Financial data carousel with auto-play and custom controls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold font-display">Trending Stocks</h4>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="h-4 w-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Auto-play
                      </>
                    )}
                  </Button>
                  <span className="text-sm text-muted-foreground font-body">
                    {currentSlide + 1} of {stockData.length}
                  </span>
                </div>
              </div>

              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {stockData.map((stock, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <StockCard stock={stock} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>

              {/* Indicators */}
              <div className="flex justify-center space-x-2">
                {stockData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* News Content Carousel */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              News Content Carousel
            </CardTitle>
            <CardDescription className="font-body">
              Article and content carousel with rich media and metadata
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold font-display">Latest Market News</h4>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View All News
                </Button>
              </div>

              <Carousel
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent>
                  {newsData.map((news, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                      <div className="p-1">
                        <NewsCard news={news} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Portfolio Carousel */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <PieChart className="h-5 w-5 mr-2 text-primary" />
              Portfolio Carousel
            </CardTitle>
            <CardDescription className="font-body">
              Multiple portfolio views with gradient backgrounds and allocation data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold font-display">Your Portfolios</h4>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Portfolio
                </Button>
              </div>

              <Carousel
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent>
                  {portfolioData.map((portfolio, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <PortfolioCard portfolio={portfolio} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Feature Showcase Carousel */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Star className="h-5 w-5 mr-2 text-primary" />
              Feature Showcase Carousel
            </CardTitle>
            <CardDescription className="font-body">
              Product features and service highlights with icons and benefits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <h4 className="text-2xl font-bold font-display mb-2">Why Choose Our Platform?</h4>
                <p className="text-muted-foreground font-body">Discover the features that make us the preferred choice for traders</p>
              </div>

              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {featuresData.map((feature, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                      <div className="p-1">
                        <FeatureCard feature={feature} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Implementation Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Code className="h-5 w-5 mr-2 text-primary" />
              Implementation Examples
            </CardTitle>
            <CardDescription className="font-body">
              Code examples for different carousel configurations and use cases
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Stock Carousel Implementation */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Stock Data Carousel</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const StockCard = ({ stock }) => (
  <div className="p-6 border border-border rounded-lg bg-card">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-xl font-bold">{stock.symbol}</h3>
        <p className="text-sm text-muted-foreground">{stock.name}</p>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold font-mono">\${stock.price.toFixed(2)}</p>
        <div className="flex items-center space-x-1">
          {stock.change >= 0 ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
          <span className={\`text-sm font-mono \${stock.change >= 0 ? 'text-success' : 'text-destructive'}\`}>
            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
    </div>
    {/* Chart placeholder */}
    <div className="h-32 bg-muted/30 rounded-lg mb-4 flex items-center justify-center">
      <LineChart className="h-8 w-8 text-muted-foreground" />
    </div>
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="text-muted-foreground">Volume</p>
        <p className="font-medium">{stock.volume}</p>
      </div>
      <div>
        <p className="text-muted-foreground">Market Cap</p>
        <p className="font-medium">{stock.marketCap}</p>
      </div>
    </div>
  </div>
);

// Carousel implementation
<Carousel
  opts={{
    align: "start",
    loop: true,
  }}
  className="w-full"
>
  <CarouselContent>
    {stockData.map((stock, index) => (
      <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
        <div className="p-1">
          <StockCard stock={stock} />
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Stock data carousel with financial information and trends</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const StockCard = ({ stock }) => (
  <div className="p-6 border border-border rounded-lg bg-card">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-xl font-bold">{stock.symbol}</h3>
        <p className="text-sm text-muted-foreground">{stock.name}</p>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold font-mono">\${stock.price.toFixed(2)}</p>
        <div className="flex items-center space-x-1">
          {stock.change >= 0 ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
          <span className={\`text-sm font-mono \${stock.change >= 0 ? 'text-success' : 'text-destructive'}\`}>
            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>
    </div>
    {/* Chart placeholder */}
    <div className="h-32 bg-muted/30 rounded-lg mb-4 flex items-center justify-center">
      <LineChart className="h-8 w-8 text-muted-foreground" />
    </div>
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="text-muted-foreground">Volume</p>
        <p className="font-medium">{stock.volume}</p>
      </div>
      <div>
        <p className="text-muted-foreground">Market Cap</p>
        <p className="font-medium">{stock.marketCap}</p>
      </div>
    </div>
  </div>
);`, 'stock-carousel')}
                    >
                      {copiedCode === 'stock-carousel' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Auto-play Implementation */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Auto-play Functionality</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const [currentSlide, setCurrentSlide] = useState(0);
const [isAutoPlaying, setIsAutoPlaying] = useState(false);

// Auto-play effect
useEffect(() => {
  if (isAutoPlaying) {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % stockData.length);
    }, 3000);
    return () => clearInterval(interval);
  }
}, [isAutoPlaying, stockData.length]);

// Control buttons
<div className="flex items-center space-x-2">
  <Button
    variant="outline"
    size="sm"
    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
  >
    {isAutoPlaying ? (
      <>
        <Pause className="h-4 w-4 mr-2" />
        Pause
      </>
    ) : (
      <>
        <Play className="h-4 w-4 mr-2" />
        Auto-play
      </>
    )}
  </Button>
  <span className="text-sm text-muted-foreground">
    {currentSlide + 1} of {stockData.length}
  </span>
</div>

// Indicators
<div className="flex justify-center space-x-2">
  {stockData.map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentSlide(index)}
      className={\`w-2 h-2 rounded-full transition-colors \${
        index === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30'
      }\`}
    />
  ))}
</div>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Auto-play carousel with controls and indicators</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const [currentSlide, setCurrentSlide] = useState(0);
const [isAutoPlaying, setIsAutoPlaying] = useState(false);

// Auto-play effect
useEffect(() => {
  if (isAutoPlaying) {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % stockData.length);
    }, 3000);
    return () => clearInterval(interval);
  }
}, [isAutoPlaying, stockData.length]);`, 'autoplay-carousel')}
                    >
                      {copiedCode === 'autoplay-carousel' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Responsive Configuration */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Responsive Configuration</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Single item on mobile, 2 on tablet, 3 on desktop
<CarouselItem className="md:basis-1/2 lg:basis-1/3">

// Single item on mobile, 2 on desktop
<CarouselItem className="md:basis-1/2">

// Always single item
<CarouselItem>

// Custom responsive breakpoints
<CarouselItem className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">

// Carousel options
<Carousel
  opts={{
    align: "start",        // Alignment: "start" | "center" | "end"
    loop: true,           // Enable infinite loop
    skipSnaps: false,     // Skip snap points
    dragFree: false,      // Free drag without snap
  }}
  orientation="vertical"  // Vertical carousel
  className="w-full"
>

// Custom spacing
<CarouselContent className="-ml-2 md:-ml-4">
  <CarouselItem className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Responsive carousel configuration options</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Single item on mobile, 2 on tablet, 3 on desktop
<CarouselItem className="md:basis-1/2 lg:basis-1/3">

// Carousel options
<Carousel
  opts={{
    align: "start",        // Alignment: "start" | "center" | "end"
    loop: true,           // Enable infinite loop
    skipSnaps: false,     // Skip snap points
    dragFree: false,      // Free drag without snap
  }}
  orientation="vertical"  // Vertical carousel
  className="w-full"
>`, 'responsive-carousel')}
                    >
                      {copiedCode === 'responsive-carousel' ? (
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

      {/* Best Practices */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective carousel design and user experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear navigation controls and indicators</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent card sizes and spacing</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement responsive breakpoints for different screen sizes</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Show partial next/previous items to indicate more content</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use auto-play sparingly and provide pause controls</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Support touch gestures for mobile devices</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Enable keyboard navigation with arrow keys</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Pause auto-play on hover or focus</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide smooth transitions and animations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include loading states for dynamic content</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Financial Data</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Update data in real-time</li>
                    <li>• Use color coding for gains/losses</li>
                    <li>• Include trend indicators</li>
                    <li>• Show relevant timeframes</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <PieChart className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Portfolio Views</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show allocation breakdowns</li>
                    <li>• Include performance metrics</li>
                    <li>• Use visual hierarchy</li>
                    <li>• Provide quick actions</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <FileText className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Content Carousels</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Prioritize recent/relevant content</li>
                    <li>• Include publication dates</li>
                    <li>• Use clear categorization</li>
                    <li>• Provide external links</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold font-display text-blue-900">Accessibility Considerations</h4>
              </div>
              <ul className="text-sm text-blue-800 font-body space-y-2">
                <li>• Provide alternative navigation methods for users who can't use gestures</li>
                <li>• Include proper ARIA labels and roles for screen readers</li>
                <li>• Ensure sufficient color contrast for all text and indicators</li>
                <li>• Allow users to disable auto-play and animations</li>
                <li>• Make navigation controls large enough for easy interaction</li>
                <li>• Provide clear focus indicators for keyboard navigation</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}