'use client';

import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  const { userRole, setUserRole } = useAppContext();

  const handleRoleNavigation = (role: 'CHW' | 'Doctor' | 'Pharmacy', path: string) => {
    setUserRole(role);
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 p-3 bg-primary/10 rounded-lg">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white text-lg font-bold">
              RC
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            RuralCare Portal
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Doctor-verified digital consultation platform bringing quality healthcare to rural communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* CHW Card */}
          <Card className="p-8 bg-card border-2 border-primary/20 hover:border-primary/50 transition-colors">
            <div className="mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👨‍⚕️</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">Health Worker</h2>
            </div>

            <p className="text-muted-foreground mb-6">
              Submit patient cases with symptoms and vitals. Track doctor responses and patient outcomes in your village.
            </p>

            <div className="space-y-2 mb-6 text-sm">
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-primary">✓</span> Submit new patient cases
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-primary">✓</span> View doctor feedback
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-primary">✓</span> Track case status
              </p>
            </div>

            <Button
              onClick={() => handleRoleNavigation('CHW', '/chw/dashboard')}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              CHW Dashboard
            </Button>
          </Card>

          {/* Doctor Card */}
          <Card className="p-8 bg-card border-2 border-accent/20 hover:border-accent/50 transition-colors">
            <div className="mb-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👨‍⚕️</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">Doctor</h2>
            </div>

            <p className="text-muted-foreground mb-6">
              Review patient cases, provide medical advice, and prescribe medicines. Make final decisions on patient care.
            </p>

            <div className="space-y-2 mb-6 text-sm">
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-accent">✓</span> Review pending cases
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-accent">✓</span> Provide medical advice
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-accent">✓</span> Prescribe medications
              </p>
            </div>

            <Button
              onClick={() => handleRoleNavigation('Doctor', '/doctor/dashboard')}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Doctor Dashboard
            </Button>
          </Card>

          {/* Pharmacy Card */}
          <Card className="p-8 bg-card border-2 border-secondary/20 hover:border-secondary/50 transition-colors">
            <div className="mb-6">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💊</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">Pharmacy</h2>
            </div>

            <p className="text-muted-foreground mb-6">
              Manage prescriptions and track medicine availability. Confirm which medications are in stock.
            </p>

            <div className="space-y-2 mb-6 text-sm">
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-secondary-foreground">✓</span> View prescriptions
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-secondary-foreground">✓</span> Update availability
              </p>
              <p className="flex items-center gap-2 text-foreground">
                <span className="text-secondary-foreground">✓</span> Track inventory
              </p>
            </div>

            <Button
              onClick={() => handleRoleNavigation('Pharmacy', '/pharmacy/dashboard')}
              variant="outline"
              className="w-full border-secondary text-foreground hover:bg-secondary/10"
            >
              Pharmacy Dashboard
            </Button>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="p-8 bg-card border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-3">1</div>
              <h3 className="font-semibold text-foreground mb-2">Health Worker Submits</h3>
              <p className="text-muted-foreground">
                CHW/ASHA submits patient cases with symptoms, vitals, and village information
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-3">2</div>
              <h3 className="font-semibold text-foreground mb-2">Doctor Reviews</h3>
              <p className="text-muted-foreground">
                Doctor reviews case, provides medical advice, and prescribes medications asynchronously
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary-foreground mb-3">3</div>
              <h3 className="font-semibold text-foreground mb-2">Pharmacy Confirms</h3>
              <p className="text-muted-foreground">
                Pharmacy confirms medicine availability so patients can access prescribed drugs
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
