import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Layers3 } from 'lucide-react';

export function ComponentsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Layers3 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Components</h1>
            <p className="text-muted-foreground">UI component library and usage examples</p>
          </div>
        </div>
        <Badge className="bg-muted text-muted-foreground border-border">
          Planned
        </Badge>
      </div>

      {/* Coming Soon */}
      <Card>
        <CardHeader>
          <CardTitle>Component Library Coming Soon</CardTitle>
          <CardDescription>
            This section will showcase all available UI components with interactive examples
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Layers3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Components in Development</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We're building a comprehensive component library with buttons, forms, 
              navigation, data display, and trading-specific components.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}