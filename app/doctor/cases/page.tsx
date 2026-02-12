'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge, RiskBadge } from '@/components/StatusBadge';

export default function DoctorCasesPage() {
  const { setCases, cases } = useAppContext();

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const pendingCases = cases.filter((c) => c.status === 'Pending');
  const reviewedCases = cases.filter((c) => c.status !== 'Pending');

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Case Queue</h1>
          <p className="text-muted-foreground">Review and provide medical advice on patient cases</p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Pending Cases ({pendingCases.length})</h2>
          {pendingCases.length === 0 ? (
            <Card className="p-8 bg-card border border-border text-center">
              <p className="text-muted-foreground">No pending cases</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingCases.map((c) => (
                <Card key={c.id} className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-sm font-mono text-muted-foreground">{c.id}</p>
                        {c.aiRiskLevel && <RiskBadge level={c.aiRiskLevel} />}
                      </div>
                      <p className="text-xl font-bold text-foreground">{c.patientName}</p>
                      <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                        <span>Age: {c.age}</span>
                        <span>•</span>
                        <span>{c.gender}</span>
                        <span>•</span>
                        <span>From: {c.village}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Submitted by: {c.submittedBy}
                      </p>
                    </div>

                    <Link href={`/doctor/case/${c.id}`}>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Review Case
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Reviewed Cases ({reviewedCases.length})</h2>
          {reviewedCases.length === 0 ? (
            <Card className="p-8 bg-card border border-border text-center">
              <p className="text-muted-foreground">No reviewed cases yet</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {reviewedCases.map((c) => (
                <Card key={c.id} className="p-6 bg-card border border-border">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-sm font-mono text-muted-foreground">{c.id}</p>
                        <StatusBadge status={c.status} />
                      </div>
                      <p className="text-lg font-bold text-foreground">{c.patientName}</p>
                      <div className="text-sm text-muted-foreground mt-1">
                        Decision: <span className="font-semibold text-primary">{c.decision}</span>
                      </div>
                    </div>

                    <Link href={`/doctor/case/${c.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
