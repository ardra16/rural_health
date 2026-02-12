'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge, RiskBadge } from '@/components/StatusBadge';

export default function CHWCasesPage() {
  const { setCases, cases } = useAppContext();
  const chw = mockUsers.chw;

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const submittedCases = cases.filter((c) => c.submittedBy.includes(chw.name));

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Cases</h1>
          <p className="text-muted-foreground">Cases submitted by {chw.name}</p>
        </div>

        {submittedCases.length === 0 ? (
          <Card className="p-12 bg-card border border-border text-center">
            <p className="text-muted-foreground mb-4">No cases submitted yet</p>
            <Link href="/chw/new-case">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                + Submit Your First Case
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {submittedCases.map((c) => (
              <Card key={c.id} className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-sm font-mono text-muted-foreground">{c.id}</p>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="text-xl font-bold text-foreground">{c.patientName}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                      <span>Age: {c.age}</span>
                      <span>•</span>
                      <span>Gender: {c.gender}</span>
                      <span>•</span>
                      <span>Village: {c.village}</span>
                    </div>
                    {c.aiRiskLevel && (
                      <div className="mt-2">
                        <RiskBadge level={c.aiRiskLevel} />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <p className="text-xs text-muted-foreground">
                      {new Date(c.submittedAt).toLocaleDateString('en-IN')}
                    </p>
                    {c.status !== 'Pending' && c.doctorName && (
                      <p className="text-sm font-medium text-primary">
                        Reviewed by {c.doctorName}
                      </p>
                    )}
                    <Link href={`/chw/case/${c.id}`}>
                      <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
