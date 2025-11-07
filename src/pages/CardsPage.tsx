import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  MoreHorizontal,
  Star,
  Heart,
  Bookmark,
  Share,
  Download,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
  Info,
  Copy,
  CheckCircle2,
  ArrowRight,
  Building,
  FileText,
  Image,
  Video,
  Music,
  Package,
  Truck,
  Shield,
  Award,
  Target,
  Zap,
  Bell,
  Settings,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  Camera,
  Mic,
  MessageSquare,
  Users,
  Crown,
  Lock,
  Key
} from 'lucide-react';
import { useState } from 'react';

export function CardsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [likedCards, setLikedCards] = useState<Set<string>>(new Set());
  const [bookmarkedCards, setBookmarkedCards] = useState<Set<string>>(new Set());

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const toggleLike = (cardId: string) => {
    const newLiked = new Set(likedCards);
    if (newLiked.has(cardId)) {
      newLiked.delete(cardId);
    } else {
      newLiked.add(cardId);
    }
    setLikedCards(newLiked);
  };

  const toggleBookmark = (cardId: string) => {
    const newBookmarked = new Set(bookmarkedCards);
    if (newBookmarked.has(cardId)) {
      newBookmarked.delete(cardId);
    } else {
      newBookmarked.add(cardId);
    }
    setBookmarkedCards(newBookmarked);
  };

  // Sample loan data (as referenced in Figma)
  const loanData = [
    {
      id: 'LN001',
      loanNumber: 'LN-2024-001234',
      borrowerName: 'John Smith',
      loanAmount: 250000,
      interestRate: 6.75,
      term: '30 years',
      status: 'Active',
      nextPayment: '2024-02-15',
      remainingBalance: 235000,
      monthlyPayment: 1623.50,
      propertyAddress: '123 Main St, Anytown, ST 12345',
      loanOfficer: 'Sarah Johnson',
      originationDate: '2024-01-15'
    },
    {
      id: 'LN002',
      loanNumber: 'LN-2024-001235',
      borrowerName: 'Emily Davis',
      loanAmount: 180000,
      interestRate: 7.25,
      term: '15 years',
      status: 'Pending',
      nextPayment: '2024-02-20',
      remainingBalance: 180000,
      monthlyPayment: 1634.20,
      propertyAddress: '456 Oak Ave, Springfield, ST 67890',
      loanOfficer: 'Michael Chen',
      originationDate: '2024-01-20'
    },
    {
      id: 'LN003',
      loanNumber: 'LN-2024-001236',
      borrowerName: 'Robert Wilson',
      loanAmount: 320000,
      interestRate: 6.50,
      term: '30 years',
      status: 'Under Review',
      nextPayment: 'N/A',
      remainingBalance: 320000,
      monthlyPayment: 2021.00,
      propertyAddress: '789 Pine Rd, Riverside, ST 54321',
      loanOfficer: 'Lisa Anderson',
      originationDate: 'Pending'
    }
  ];

  // Trading portfolio cards
  const portfolioCards = [
    {
      id: 'portfolio-1',
      name: 'Growth Portfolio',
      value: 125430,
      change: 12.5,
      description: 'High-growth technology and innovation stocks',
      allocation: { stocks: 85, bonds: 10, cash: 5 },
      color: 'from-blue-500 to-purple-600',
      positions: 12,
      lastUpdated: '2 min ago'
    },
    {
      id: 'portfolio-2',
      name: 'Conservative Portfolio',
      value: 89250,
      change: 4.2,
      description: 'Balanced mix of dividend stocks and bonds',
      allocation: { stocks: 60, bonds: 35, cash: 5 },
      color: 'from-green-500 to-teal-600',
      positions: 8,
      lastUpdated: '5 min ago'
    },
    {
      id: 'portfolio-3',
      name: 'Income Portfolio',
      value: 67890,
      change: 6.8,
      description: 'Dividend-focused stocks and REITs',
      allocation: { stocks: 70, bonds: 20, cash: 10 },
      color: 'from-orange-500 to-red-600',
      positions: 15,
      lastUpdated: '1 min ago'
    }
  ];

  // User profile cards
  const userProfiles = [
    {
      id: 'user-1',
      name: 'Sarah Johnson',
      role: 'Senior Portfolio Manager',
      avatar: '/api/placeholder/64/64',
      email: 'sarah.johnson@mtrade.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      joinDate: 'January 2019',
      performance: '+24.5%',
      clients: 45,
      aum: '$125M',
      status: 'online'
    },
    {
      id: 'user-2',
      name: 'Michael Chen',
      role: 'Quantitative Analyst',
      avatar: '/api/placeholder/64/64',
      email: 'michael.chen@mtrade.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      joinDate: 'March 2020',
      performance: '+18.2%',
      clients: 32,
      aum: '$89M',
      status: 'away'
    },
    {
      id: 'user-3',
      name: 'Lisa Anderson',
      role: 'Risk Management Director',
      avatar: '/api/placeholder/64/64',
      email: 'lisa.anderson@mtrade.com',
      phone: '+1 (555) 345-6789',
      location: 'Chicago, IL',
      joinDate: 'September 2018',
      performance: '+31.7%',
      clients: 67,
      aum: '$203M',
      status: 'offline'
    }
  ];

  // Product/service cards
  const serviceCards = [
    {
      id: 'service-1',
      title: 'Premium Trading',
      description: 'Advanced trading tools with real-time analytics and AI-powered insights',
      price: '$99/month',
      features: ['Real-time data', 'Advanced charts', 'AI insights', 'Priority support'],
      popular: true,
      image: '/api/placeholder/300/200'
    },
    {
      id: 'service-2',
      title: 'Portfolio Management',
      description: 'Professional portfolio management with personalized investment strategies',
      price: '$199/month',
      features: ['Dedicated advisor', 'Custom strategy', 'Quarterly reviews', 'Tax optimization'],
      popular: false,
      image: '/api/placeholder/300/200'
    },
    {
      id: 'service-3',
      title: 'Institutional Services',
      description: 'Enterprise-grade solutions for institutional investors and fund managers',
      price: 'Custom pricing',
      features: ['White-label platform', 'API access', 'Compliance tools', '24/7 support'],
      popular: false,
      image: '/api/placeholder/300/200'
    }
  ];

  // News/article cards
  const newsCards = [
    {
      id: 'news-1',
      title: 'Tech Stocks Rally on Strong Earnings',
      summary: 'Major technology companies report better-than-expected quarterly results, driving market optimism and investor confidence.',
      category: 'Market News',
      author: 'Financial Times',
      publishDate: '2 hours ago',
      readTime: '3 min read',
      image: '/api/placeholder/400/250',
      tags: ['Technology', 'Earnings', 'Market']
    },
    {
      id: 'news-2',
      title: 'Federal Reserve Signals Rate Stability',
      summary: 'Central bank indicates potential pause in interest rate adjustments amid economic uncertainty and inflation concerns.',
      category: 'Economic Policy',
      author: 'Reuters',
      publishDate: '4 hours ago',
      readTime: '5 min read',
      image: '/api/placeholder/400/250',
      tags: ['Federal Reserve', 'Interest Rates', 'Policy']
    },
    {
      id: 'news-3',
      title: 'Cryptocurrency Market Sees Renewed Interest',
      summary: 'Digital assets gain momentum as institutional investors increase their exposure to crypto markets and blockchain technology.',
      category: 'Cryptocurrency',
      author: 'Bloomberg',
      publishDate: '6 hours ago',
      readTime: '4 min read',
      image: '/api/placeholder/400/250',
      tags: ['Cryptocurrency', 'Bitcoin', 'Blockchain']
    }
  ];

  // Loan card component (as referenced in Figma)
  const LoanCard = ({ loan }: { loan: any }) => (
    <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-display">{loan.loanNumber}</CardTitle>
            <CardDescription className="font-body">{loan.borrowerName}</CardDescription>
          </div>
          <Badge variant={
            loan.status === 'Active' ? 'success' : 
            loan.status === 'Pending' ? 'warning' : 'outline'
          }>
            {loan.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground font-body">Loan Amount</p>
            <p className="font-semibold font-display">${loan.loanAmount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-body">Interest Rate</p>
            <p className="font-semibold font-display">{loan.interestRate}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-body">Monthly Payment</p>
            <p className="font-semibold font-display">${loan.monthlyPayment.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-body">Remaining Balance</p>
            <p className="font-semibold font-display">${loan.remainingBalance.toLocaleString()}</p>
          </div>
        </div>
        
        <Separator />
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Building className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">{loan.propertyAddress}</span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">Loan Officer: {loan.loanOfficer}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">Next Payment: {loan.nextPayment}</span>
          </div>
        </div>
        
        <div className="flex space-x-2 pt-2">
          <Button size="sm" className="flex-1">
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            <FileText className="h-4 w-4 mr-2" />
            Documents
          </Button>
          <Button size="sm" variant="outline">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  // Portfolio card component
  const PortfolioCard = ({ portfolio }: { portfolio: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200">
      <div className={`bg-gradient-to-br ${portfolio.color} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold font-display">{portfolio.name}</h3>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        <div className="mb-4">
          <p className="text-3xl font-bold font-mono">${portfolio.value.toLocaleString()}</p>
          <div className="flex items-center space-x-2">
            {portfolio.change >= 0 ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span className="text-sm opacity-90 font-body">
              {portfolio.change >= 0 ? '+' : ''}{portfolio.change}% this year
            </span>
          </div>
        </div>
        <p className="text-sm opacity-80 font-body">{portfolio.description}</p>
      </div>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-body">Allocation</span>
            <span className="font-medium font-body">{portfolio.positions} positions</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-body">Stocks</span>
              <span className="font-medium font-body">{portfolio.allocation.stocks}%</span>
            </div>
            <Progress value={portfolio.allocation.stocks} className="h-2" />
            <div className="flex justify-between text-sm">
              <span className="font-body">Bonds</span>
              <span className="font-medium font-body">{portfolio.allocation.bonds}%</span>
            </div>
            <Progress value={portfolio.allocation.bonds} className="h-2" />
            <div className="flex justify-between text-sm">
              <span className="font-body">Cash</span>
              <span className="font-medium font-body">{portfolio.allocation.cash}%</span>
            </div>
            <Progress value={portfolio.allocation.cash} className="h-2" />
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-muted-foreground font-body">Updated {portfolio.lastUpdated}</span>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analyze
              </Button>
              <Button size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Manage
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // User profile card component
  const UserProfileCard = ({ user }: { user: any }) => (
    <Card className="hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-lg font-display">
                {user.name.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
              user.status === 'online' ? 'bg-success' : 
              user.status === 'away' ? 'bg-warning' : 'bg-muted-foreground'
            }`} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold font-display">{user.name}</h3>
            <p className="text-sm text-muted-foreground font-body">{user.role}</p>
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-warning" />
                <span className="text-xs font-body">{user.performance}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs font-body">{user.clients} clients</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground font-body">AUM</p>
            <p className="font-semibold font-display">{user.aum}</p>
          </div>
          <div>
            <p className="text-muted-foreground font-body">Joined</p>
            <p className="font-semibold font-display">{user.joinDate}</p>
          </div>
        </div>
        
        <Separator />
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">{user.email}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">{user.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-body">{user.location}</span>
          </div>
        </div>
        
        <div className="flex space-x-2 pt-2">
          <Button size="sm" className="flex-1">
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            <User className="h-4 w-4 mr-2" />
            Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  // Service/product card component
  const ServiceCard = ({ service }: { service: any }) => (
    <Card className={`hover:shadow-lg transition-all duration-200 ${service.popular ? 'ring-2 ring-primary' : ''}`}>
      {service.popular && (
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium font-display">
          Most Popular
        </div>
      )}
      <div className="h-48 bg-muted/30 flex items-center justify-center">
        <Image className="h-16 w-16 text-muted-foreground" />
      </div>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-display">{service.title}</CardTitle>
          <Badge variant="outline">{service.price}</Badge>
        </div>
        <CardDescription className="font-body">{service.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {service.features.map((feature: string, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span className="text-sm font-body">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-2 pt-4">
          <Button className="flex-1">
            Get Started
          </Button>
          <Button variant="outline">
            <Info className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  // News/article card component
  const NewsCard = ({ article }: { article: any }) => (
    <Card className="hover:shadow-lg transition-all duration-200 group">
      <div className="h-48 bg-muted/30 flex items-center justify-center overflow-hidden">
        <Image className="h-16 w-16 text-muted-foreground group-hover:scale-110 transition-transform duration-200" />
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline">{article.category}</Badge>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleLike(article.id)}
              className="h-8 w-8 p-0"
            >
              <Heart className={`h-4 w-4 ${likedCards.has(article.id) ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleBookmark(article.id)}
              className="h-8 w-8 p-0"
            >
              <Bookmark className={`h-4 w-4 ${bookmarkedCards.has(article.id) ? 'fill-primary text-primary' : ''}`} />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Share className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <CardTitle className="font-display group-hover:text-primary transition-colors">
          {article.title}
        </CardTitle>
        <CardDescription className="font-body">{article.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <span className="font-body">{article.author}</span>
            <span className="font-body">{article.publishDate}</span>
          </div>
          <span className="font-body">{article.readTime}</span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {article.tags.map((tag: string, index: number) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <Button className="w-full group">
          Read Article
          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CreditCard className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Cards</h1>
            <p className="text-muted-foreground font-body">Card components with headers, content, footers, and interactive elements</p>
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
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Content Cards</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Cards with headers, body content, and footer actions
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Image className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Media Cards</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Cards featuring images, videos, and rich media content
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Profile Cards</h3>
                <p className="text-sm text-muted-foreground font-body">
                  User profiles with avatars, contact info, and actions
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Data Cards</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Financial data, metrics, and analytics displays
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic Card Anatomy */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CreditCard className="h-5 w-5 mr-2 text-primary" />
              Card Anatomy
            </CardTitle>
            <CardDescription className="font-body">
              Understanding the structure and components of cards
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Visual Example */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Card Structure</h4>
                <Card className="border-2 border-dashed border-primary/30">
                  <CardHeader className="bg-primary/5 border-b border-primary/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="font-display">Card Header</CardTitle>
                        <CardDescription className="font-body">Optional description or subtitle</CardDescription>
                      </div>
                      <Badge variant="outline">Header Badge</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="bg-muted/10 p-6">
                    <div className="space-y-4">
                      <p className="font-body">
                        This is the card body content area. It can contain text, images, 
                        forms, data, or any other content.
                      </p>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-body">Feature or benefit item</span>
                      </div>
                      <Separator />
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground font-body">Label</p>
                          <p className="font-semibold font-display">Value</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground font-body">Label</p>
                          <p className="font-semibold font-display">Value</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <div className="bg-muted/5 border-t border-border p-4">
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">Primary Action</Button>
                      <Button size="sm" variant="outline" className="flex-1">Secondary</Button>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Component Breakdown */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Component Breakdown</h4>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium font-display mb-2">CardHeader</h5>
                    <p className="text-sm text-muted-foreground font-body mb-2">
                      Contains the card title, description, and optional header actions
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      &lt;CardHeader&gt;&lt;CardTitle&gt;&lt;CardDescription&gt;
                    </code>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium font-display mb-2">CardContent</h5>
                    <p className="text-sm text-muted-foreground font-body mb-2">
                      Main content area with padding and flexible layout
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      &lt;CardContent&gt;...content...&lt;/CardContent&gt;
                    </code>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium font-display mb-2">Card Footer</h5>
                    <p className="text-sm text-muted-foreground font-body mb-2">
                      Action buttons, links, or additional metadata
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      &lt;div className="p-4 border-t"&gt;...actions...&lt;/div&gt;
                    </code>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium font-display mb-2">Interactive Elements</h5>
                    <p className="text-sm text-muted-foreground font-body mb-2">
                      Buttons, links, form controls, and hover states
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      hover:shadow-lg transition-all duration-200
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Loan Cards (Figma Reference) */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Building className="h-5 w-5 mr-2 text-primary" />
              Loan Cards (Figma Reference)
            </CardTitle>
            <CardDescription className="font-body">
              Loan management cards with detailed financial information and status tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {loanData.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Portfolio Cards */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <PieChart className="h-5 w-5 mr-2 text-primary" />
              Portfolio Cards
            </CardTitle>
            <CardDescription className="font-body">
              Investment portfolio cards with performance metrics and allocation data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {portfolioCards.map((portfolio) => (
                <PortfolioCard key={portfolio.id} portfolio={portfolio} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* User Profile Cards */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <User className="h-5 w-5 mr-2 text-primary" />
              User Profile Cards
            </CardTitle>
            <CardDescription className="font-body">
              Team member and user profile cards with contact information and status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {userProfiles.map((user) => (
                <UserProfileCard key={user.id} user={user} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Service/Product Cards */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Package className="h-5 w-5 mr-2 text-primary" />
              Service Cards
            </CardTitle>
            <CardDescription className="font-body">
              Product and service offering cards with pricing and feature lists
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {serviceCards.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* News/Article Cards */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              News & Article Cards
            </CardTitle>
            <CardDescription className="font-body">
              Content cards with media, metadata, and interactive elements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {newsCards.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Card Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Card Variants & States
            </CardTitle>
            <CardDescription className="font-body">
              Different card styles, states, and interactive behaviors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Elevated Card */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-display">Elevated Card</CardTitle>
                  <CardDescription className="font-body">Card with enhanced shadow</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card uses shadow-lg for more prominence.</p>
                </CardContent>
              </Card>

              {/* Bordered Card */}
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display">Bordered Card</CardTitle>
                  <CardDescription className="font-body">Card with colored border</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card has a primary-colored border.</p>
                </CardContent>
              </Card>

              {/* Gradient Card */}
              <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display">Gradient Card</CardTitle>
                  <CardDescription className="font-body">Card with gradient background</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card uses a subtle gradient background.</p>
                </CardContent>
              </Card>

              {/* Interactive Card */}
              <Card className="hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer">
                <CardHeader>
                  <CardTitle className="font-display">Interactive Card</CardTitle>
                  <CardDescription className="font-body">Hover for animation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card has hover animations and scaling.</p>
                </CardContent>
              </Card>

              {/* Status Card - Success */}
              <Card className="border-l-4 border-l-success bg-success/5">
                <CardHeader>
                  <CardTitle className="flex items-center font-display">
                    <CheckCircle className="h-5 w-5 mr-2 text-success" />
                    Success State
                  </CardTitle>
                  <CardDescription className="font-body">Positive status indicator</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card indicates a successful state or action.</p>
                </CardContent>
              </Card>

              {/* Status Card - Warning */}
              <Card className="border-l-4 border-l-warning bg-warning/5">
                <CardHeader>
                  <CardTitle className="flex items-center font-display">
                    <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
                    Warning State
                  </CardTitle>
                  <CardDescription className="font-body">Attention required</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-body">This card indicates a warning or caution state.</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Implementation Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Implementation Examples
            </CardTitle>
            <CardDescription className="font-body">
              Code examples for implementing different card types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Card */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Basic Card Structure</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Card className="hover:shadow-lg transition-all duration-200">
  <CardHeader>
    <div className="flex items-center justify-between">
      <div>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Optional description</CardDescription>
      </div>
      <Badge variant="outline">Status</Badge>
    </div>
  </CardHeader>
  <CardContent>
    <div className="space-y-4">
      <p>Card content goes here...</p>
      <Separator />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Label</p>
          <p className="font-semibold">Value</p>
        </div>
      </div>
    </div>
  </CardContent>
  <div className="p-4 border-t border-border">
    <div className="flex space-x-2">
      <Button size="sm" className="flex-1">Primary</Button>
      <Button size="sm" variant="outline">Secondary</Button>
    </div>
  </div>
</Card>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Complete card with header, content, and footer</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Card className="hover:shadow-lg transition-all duration-200">
  <CardHeader>
    <div className="flex items-center justify-between">
      <div>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Optional description</CardDescription>
      </div>
      <Badge variant="outline">Status</Badge>
    </div>
  </CardHeader>
  <CardContent>
    <div className="space-y-4">
      <p>Card content goes here...</p>
      <Separator />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Label</p>
          <p className="font-semibold">Value</p>
        </div>
      </div>
    </div>
  </CardContent>
  <div className="p-4 border-t border-border">
    <div className="flex space-x-2">
      <Button size="sm" className="flex-1">Primary</Button>
      <Button size="sm" variant="outline">Secondary</Button>
    </div>
  </div>
</Card>`, 'basic-card')}
                    >
                      {copiedCode === 'basic-card' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Profile Card */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Profile Card with Avatar</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Card>
  <CardHeader>
    <div className="flex items-center space-x-4">
      <div className="relative">
        <Avatar className="h-16 w-16">
          <AvatarImage src="/avatar.jpg" alt="User Name" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background" />
      </div>
      <div>
        <h3 className="font-semibold">User Name</h3>
        <p className="text-sm text-muted-foreground">Role/Title</p>
      </div>
    </div>
  </CardHeader>
  <CardContent>
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <Mail className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">email@example.com</span>
      </div>
      <div className="flex items-center space-x-2">
        <Phone className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">+1 (555) 123-4567</span>
      </div>
    </div>
  </CardContent>
</Card>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Profile card with avatar and contact information</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Card>
  <CardHeader>
    <div className="flex items-center space-x-4">
      <div className="relative">
        <Avatar className="h-16 w-16">
          <AvatarImage src="/avatar.jpg" alt="User Name" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background" />
      </div>
      <div>
        <h3 className="font-semibold">User Name</h3>
        <p className="text-sm text-muted-foreground">Role/Title</p>
      </div>
    </div>
  </CardHeader>
  <CardContent>
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <Mail className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">email@example.com</span>
      </div>
      <div className="flex items-center space-x-2">
        <Phone className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">+1 (555) 123-4567</span>
      </div>
    </div>
  </CardContent>
</Card>`, 'profile-card')}
                    >
                      {copiedCode === 'profile-card' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Status Card */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Status Card with Border</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Card className="border-l-4 border-l-primary bg-primary/5">
  <CardHeader>
    <CardTitle className="flex items-center">
      <CheckCircle className="h-5 w-5 mr-2 text-primary" />
      Status Title
    </CardTitle>
    <CardDescription>Status description or message</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Metric</p>
        <p className="text-2xl font-bold text-primary">$1,234</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Change</p>
        <p className="text-lg font-semibold text-success">+12.5%</p>
      </div>
    </div>
  </CardContent>
</Card>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Status card with colored border and metrics</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Card className="border-l-4 border-l-primary bg-primary/5">
  <CardHeader>
    <CardTitle className="flex items-center">
      <CheckCircle className="h-5 w-5 mr-2 text-primary" />
      Status Title
    </CardTitle>
    <CardDescription>Status description or message</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Metric</p>
        <p className="text-2xl font-bold text-primary">$1,234</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Change</p>
        <p className="text-lg font-semibold text-success">+12.5%</p>
      </div>
    </div>
  </CardContent>
</Card>`, 'status-card')}
                    >
                      {copiedCode === 'status-card' ? (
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
              Guidelines for effective card design and implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent padding and spacing throughout cards</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement hover states for interactive cards</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use appropriate shadows and borders for visual hierarchy</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Maintain consistent card heights in grid layouts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use semantic colors for status indicators</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Content Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep card titles concise and descriptive</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear visual hierarchy with typography</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Group related information logically</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear call-to-action buttons</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include relevant metadata and timestamps</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <DollarSign className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Financial Data</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use monospace fonts for prices</li>
                    <li>• Color-code gains and losses</li>
                    <li>• Show percentage changes</li>
                    <li>• Include currency formatting</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <User className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">User Profiles</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show online/offline status</li>
                    <li>• Include performance metrics</li>
                    <li>• Provide contact actions</li>
                    <li>• Display role and permissions</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Building className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Loan Cards</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Highlight loan numbers prominently</li>
                    <li>• Show payment status clearly</li>
                    <li>• Include property information</li>
                    <li>• Provide quick actions</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}