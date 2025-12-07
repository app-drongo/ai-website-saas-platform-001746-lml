'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Zap,
  BarChart3,
  Shield,
  Workflow,
  Clock,
  Users,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Everything you need to optimize your business',
  subtitle: 'Powerful features designed for modern enterprises seeking operational excellence',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Zap',
      title: 'Intelligent Automation',
      description:
        'Streamline repetitive tasks with AI-powered workflows that adapt to your business needs',
      badge: 'Popular',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Get deep insights into your operations with real-time dashboards and predictive analytics',
      badge: 'New',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance with SOC 2, GDPR, and industry standards',
      badge: '',
    },
    {
      icon: 'Workflow',
      title: 'Custom Workflows',
      description:
        'Build and deploy custom business processes without writing a single line of code',
      badge: '',
    },
    {
      icon: 'Clock',
      title: '24/7 Monitoring',
      description:
        'Continuous system monitoring with instant alerts and automated issue resolution',
      badge: '',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Seamless collaboration tools with role-based access and real-time communication',
      badge: '',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      BarChart3,
      Shield,
      Workflow,
      Clock,
      Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    {getIcon(feature.icon)}
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  )}
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>

                <div className="flex items-center text-primary font-medium group-hover:text-primary/80 transition-colors">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm">Included in all plans</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted text-muted-foreground rounded-2xl p-12">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to transform your business?
            </h3>
            <p className="text-lg mb-8">
              Join thousands of companies already using our platform to streamline operations and
              drive growth.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
