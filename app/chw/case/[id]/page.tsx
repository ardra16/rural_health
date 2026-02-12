'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge, RiskBadge } from '@/components/StatusBadge';

interface PageProps {
  params: {
    id: string;
  };
}

export default function CaseDetailsPage({ params }: PageProps) {
  const { setCases, cases } = useAppContext();

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const patientCase = cases.find((c) => c.id === params.id);

  if (!patientCase) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border border-border text-center">
            <p className="text-muted-foreground mb-4">Case not found</p>
            <Link href="/chw/cases">
              <Button variant="outline">Back to Cases</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/chw/cases" className="inline-block mb-6">
          <Button variant="outline" className="border-border bg-transparent">
            ← Back to Cases
          </Button>
        </Link>

        <div className="mb-6 flex items-center gap-3">
          <p className="text-sm font-mono text-muted-foreground">{patientCase.id}</p>
          <StatusBadge status={patientCase.status} />
          {patientCase.aiRiskLevel && <RiskBadge level={patientCase.aiRiskLevel} />}
        </div>

        {/* Patient Information */}
        <Card className="p-6 bg-card border border-border mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-4">{patientCase.patientName}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Age</p>
              <p className="text-lg font-semibold text-foreground">{patientCase.age} years</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Gender</p>
              <p className="text-lg font-semibold text-foreground">{patientCase.gender}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Village</p>
              <p className="text-lg font-semibold text-foreground">{patientCase.village}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Submitted Date</p>
              <p className="text-lg font-semibold text-foreground">
                {new Date(patientCase.submittedAt).toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>
        </Card>

        {/* Symptoms */}
        <Card className="p-6 bg-card border border-border mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Symptoms</h2>
          <div className="flex flex-wrap gap-2">
            {patientCase.symptoms.map((symptom) => (
              <span
                key={symptom}
                className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                {symptom}
              </span>
            ))}
          </div>
        </Card>

        {/* Vitals */}
        <Card className="p-6 bg-card border border-border mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Vitals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Blood Pressure</p>
              <p className="text-2xl font-bold text-foreground">
                {patientCase.systolicBP}/{patientCase.diastolicBP}
              </p>
              <p className="text-xs text-muted-foreground">mmHg</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Temperature</p>
              <p className="text-2xl font-bold text-foreground">{patientCase.temperature}</p>
              <p className="text-xs text-muted-foreground">°C</p>
            </div>
          </div>
        </Card>

        {/* Doctor's Review */}
        {patientCase.status !== 'Pending' && (
          <>
            <Card className="p-6 bg-card border border-border mb-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Doctor's Review</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Doctor</p>
                  <p className="text-lg font-semibold text-foreground">{patientCase.doctorName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Medical Advice</p>
                  <p className="text-foreground">{patientCase.medicalAdvice}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Decision</p>
                  <p className="text-lg font-semibold text-primary">{patientCase.decision}</p>
                </div>
              </div>
            </Card>

            {/* Prescription */}
            {patientCase.prescription && (
              <Card className="p-6 bg-card border border-border mb-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Prescription</h2>
                <div className="space-y-3">
                  {patientCase.prescription.medicines.map((med) => (
                    <div key={med.id} className="p-4 bg-background rounded-lg border border-border">
                      <p className="font-semibold text-foreground">{med.name}</p>
                      <div className="text-sm text-muted-foreground mt-2 space-y-1">
                        <p>Dosage: {med.dosage}</p>
                        <p>Frequency: {med.frequency}</p>
                        <p>Duration: {med.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
