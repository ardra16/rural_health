'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';

export default function CHWDashboard() {
  const { setCases, cases } = useAppContext();

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const chw = mockUsers.chw;
  const submittedCases = cases.filter((c) => c.submittedBy.includes(chw.name));
  const pendingCount = submittedCases.filter((c) => c.status === 'Pending').length;
  const reviewedCount = submittedCases.filter((c) => c.status === 'Reviewed').length;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">CHW Dashboard</h1>
          <p className="text-muted-foreground">Welcome, {chw.name} ({chw.role}) - {chw.village}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Cases Submitted</div>
            <div className="text-4xl font-bold text-primary">{submittedCases.length}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Pending Review</div>
            <div className="text-4xl font-bold text-accent">{pendingCount}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Doctor Reviewed</div>
            <div className="text-4xl font-bold text-emerald-600">{reviewedCount}</div>
          </Card>
        </div>

        <div className="flex gap-3 mb-8">
          <Link href="/chw/new-case">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              + Submit New Case
            </Button>
          </Link>
          <Link href="/chw/cases">
            <Button variant="outline" className="border-border bg-transparent">
              View All Cases
            </Button>
          </Link>
        </div>

        <Card className="p-6 bg-card border border-border">
          <h2 className="text-xl font-bold text-foreground mb-4">Recent Cases</h2>
          <div className="space-y-3">
            {submittedCases.slice(0, 3).length > 0 ? (
              submittedCases.slice(0, 3).map((c) => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                  <div>
                    <p className="font-medium text-foreground">{c.patientName}</p>
                    <p className="text-sm text-muted-foreground">{c.village} • Age {c.age}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={c.status} />
                    <Link href={`/chw/case/${c.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">No cases submitted yet</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
