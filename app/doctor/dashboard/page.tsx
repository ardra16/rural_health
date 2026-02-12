'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge, RiskBadge } from '@/components/StatusBadge';

export default function DoctorDashboard() {
  const { setCases, cases } = useAppContext();

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const doctor = mockUsers.doctor;
  const pendingCases = cases.filter((c) => c.status === 'Pending');
  const reviewedCases = cases.filter((c) => c.status === 'Reviewed');
  const emergencyCases = cases.filter((c) => c.status === 'Emergency');

  const casesByRisk = {
    High: cases.filter((c) => c.aiRiskLevel === 'High').length,
    Medium: cases.filter((c) => c.aiRiskLevel === 'Medium').length,
    Low: cases.filter((c) => c.aiRiskLevel === 'Low').length,
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Doctor Dashboard</h1>
          <p className="text-muted-foreground">Welcome, {doctor.name} - {doctor.qualification}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Pending Review</div>
            <div className="text-4xl font-bold text-accent">{pendingCases.length}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Already Reviewed</div>
            <div className="text-4xl font-bold text-emerald-600">{reviewedCases.length}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Emergency Cases</div>
            <div className="text-4xl font-bold text-red-600">{emergencyCases.length}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Cases</div>
            <div className="text-4xl font-bold text-primary">{cases.length}</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4 bg-red-50 border border-red-200">
            <p className="text-sm font-medium text-red-800 mb-1">High Risk</p>
            <p className="text-2xl font-bold text-red-600">{casesByRisk.High}</p>
          </Card>
          <Card className="p-4 bg-amber-50 border border-amber-200">
            <p className="text-sm font-medium text-amber-800 mb-1">Medium Risk</p>
            <p className="text-2xl font-bold text-amber-600">{casesByRisk.Medium}</p>
          </Card>
          <Card className="p-4 bg-emerald-50 border border-emerald-200">
            <p className="text-sm font-medium text-emerald-800 mb-1">Low Risk</p>
            <p className="text-2xl font-bold text-emerald-600">{casesByRisk.Low}</p>
          </Card>
        </div>

        <div className="flex gap-3 mb-8">
          <Link href="/doctor/cases">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Review Cases
            </Button>
          </Link>
        </div>

        <Card className="p-6 bg-card border border-border">
          <h2 className="text-xl font-bold text-foreground mb-4">Pending Cases</h2>
          <div className="space-y-3">
            {pendingCases.length > 0 ? (
              pendingCases.slice(0, 5).map((c) => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{c.patientName}</p>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">Age {c.age}</span>
                      {c.aiRiskLevel && <RiskBadge level={c.aiRiskLevel} />}
                    </div>
                  </div>
                  <Link href={`/doctor/case/${c.id}`}>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Review
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">All cases reviewed!</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
