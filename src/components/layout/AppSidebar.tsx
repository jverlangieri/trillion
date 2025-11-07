import { Link, useLocation } from 'react-router-dom';
import { 
  Home,
  Palette, 
  Type, 
  Layout, 
  Layers3,
  Shapes,
  FileText,
  MessageSquare,
  AlertTriangle,
  Tag,
  Grid3X3,
  Zap,
  Loader2,
  Bell,
  List,
  ChevronDown,
  Image,
  ChevronRight,
  Square,
  BarChart3,
  CreditCard,
  Layers,
  Navigation
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

const navigation = [
  { name: 'Overview', href: '/', icon: Home },
  { name: 'Colors', href: '/colors', icon: Palette },
  { name: 'Typography', href: '/typography', icon: Type },
  { name: 'Layout', href: '/layout', icon: Layout },
  { name: 'Icons', href: '/icons', icon: Shapes },
  { name: 'Cards', href: '/cards', icon: CreditCard },
  { name: 'Input Groups', href: '/input-groups', icon: Layers },
  { name: 'Navigation', href: '/navigation', icon: Navigation },
  { name: 'Buttons', href: '/buttons', icon: Zap },
  { name: 'Forms', href: '/forms', icon: FileText },
  { name: 'Tables', href: '/tables', icon: Grid3X3 },
  { name: 'Loading & Progress', href: '/loading-progress', icon: Loader2 },
  { name: 'Popovers & Tooltips', href: '/popovers-tooltips', icon: MessageSquare },
  { name: 'Alerts', href: '/alerts', icon: AlertTriangle },
  { name: 'Badges', href: '/badges', icon: Tag },
  { name: 'Toasts', href: '/toasts', icon: Bell },
  { name: 'List Group', href: '/list-group', icon: List },
  { name: 'Dropdown', href: '/dropdown', icon: ChevronDown },
  { name: 'Carousel', href: '/carousel', icon: Image },
  { name: 'Collapse', href: '/collapse', icon: ChevronRight },
  { name: 'Modals & Dialogs', href: '/modals-dialogs', icon: Square },
  { name: 'Charts & Data Viz', href: '/charts', icon: BarChart3 },
];

// Group navigation items by category
const foundationItems = navigation.slice(0, 5); // Overview through Icons
const componentItems = navigation.slice(5); // Cards through Charts

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar>      
      <SidebarContent className="sidebar-gradient">
        {/* Foundation Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-display">Foundation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {foundationItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link to={item.href} className="font-body flex items-center gap-2 w-full">
                        <item.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Components Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="font-display">Components</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {componentItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link to={item.href} className="font-body flex items-center gap-2 w-full">
                        <item.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}