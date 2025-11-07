import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Palette, 
  Type, 
  Layout, 
  Layers3,
  Shapes,
  MessageSquare,
  AlertTriangle,
  Tag,
  FileText,
  Grid3X3,
  Zap,
  Loader2,
  BarChart3,
  DollarSign,
  Settings,
  Bell,
  List,
  ChevronDown,
  Image,
  ChevronRight,
  Square,
  CreditCard,
  Layers,
  Navigation
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  const sections = [
    {
      title: 'Colors',
      description: 'Brand colors, semantic colors, and color usage guidelines',
      icon: Palette,
      href: '/colors',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Typography',
      description: 'Font families, scales, weights, and text styles',
      icon: Type,
      href: '/typography',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Layout',
      description: 'Grid systems, spacing, and layout patterns',
      icon: Layout,
      href: '/layout',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Icons',
      description: 'Icon library and usage guidelines',
      icon: Shapes,
      href: '/icons',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Cards',
      description: 'Card components with headers, content, footers, and interactive elements',
      icon: CreditCard,
      href: '/cards',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Input Groups',
      description: 'Input fields with integrated add-ons, selectors, and interactive elements',
      icon: Layers,
      href: '/input-groups',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Navigation',
      description: 'Breadcrumbs, tab navigation, and step indicators for user guidance',
      icon: Navigation,
      href: '/navigation',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Buttons',
      description: 'Interactive elements for user actions and navigation',
      icon: Zap,
      href: '/buttons',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Forms',
      description: 'Input fields, validation, and form components',
      icon: FileText,
      href: '/forms',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Tables',
      description: 'Data tables with sorting, filtering, and pagination',
      icon: Grid3X3,
      href: '/tables',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Loading & Progress',
      description: 'Spinners, progress bars, and loading states',
      icon: Loader2,
      href: '/loading-progress',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Popovers & Tooltips',
      description: 'Interactive overlays and contextual information',
      icon: MessageSquare,
      href: '/popovers-tooltips',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Alerts',
      description: 'System notifications and user feedback components',
      icon: AlertTriangle,
      href: '/alerts',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Badges',
      description: 'Labels, tags, and status indicators for your interface',
      icon: Tag,
      href: '/badges',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Toasts',
      description: 'Temporary notification messages for user feedback',
      icon: Bell,
      href: '/toasts',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'List Group',
      description: 'Organized collections of related items with consistent formatting',
      icon: List,
      href: '/list-group',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Dropdown',
      description: 'Dropdown menus and select components for navigation and actions',
      icon: ChevronDown,
      href: '/dropdown',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Carousel',
      description: 'Interactive content sliders and image galleries',
      icon: Image,
      href: '/carousel',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Collapse',
      description: 'Expandable content sections and accordion components',
      icon: ChevronRight,
      href: '/collapse',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Modals & Dialogs',
      description: 'Modal dialogs, alerts, and overlay components for user interactions',
      icon: Square,
      href: '/modals-dialogs',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    },
    {
      title: 'Charts & Data Visualization',
      description: 'Interactive charts and graphs for financial data analysis',
      icon: BarChart3,
      href: '/charts',
      status: 'Complete',
      color: 'bg-primary/10 text-primary border-primary/20'
    }
  ];

  return (
    <div className="space-y-8 ">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-6xl tracking-tight mb-6 text-gradient">
          <b>m</b>Trade DESIGN SYSTEM
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A comprehensive design system built for professional trading platforms. 
          Featuring your brand colors, typography, and component library.
        </p>
      </section>

      {/* Design System Sections */}
      <section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Card key={section.title} className="card-elevated hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <section.icon className="h-8 w-8 text-primary" />
                  <Badge className={section.color}>
                    {section.status}
                  </Badge>
                </div>
                <CardTitle className="text-[32px] leading-[40px] font-normal font-display">{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="secondary">
                  <Link to={section.href}>
                    View {section.title}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}