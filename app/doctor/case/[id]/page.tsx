'use client';

import React from "react"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StatusBadge, RiskBadge } from '@/components/StatusBadge';

interface PageProps {
  params: {
    id: string;
  };
}

export default function CaseReviewPage({ params }: PageProps) {
  const router = useRouter();
  const { setCases, cases, updateCase } = useAppContext();
  const doctor = mockUsers.doctor;
  const [formData, setFormData] = useState({
    medicalAdvice: '',
    medicine1Name: '',
    medicine1Dosage: '',
    medicine1Frequency: '',
    medicine1Duration: '',
    medicine2Name: '',
    medicine2Dosage: '',
    medicine2Frequency: '',
    medicine2Duration: '',
    decision: 'Home care' as const,
  });

  const [aiRiskReview, setAiRiskReview] = useState({
    acceptAiSuggestion: true,
    overrideReason: '',
  });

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
            <Link href="/doctor/cases">
              <Button variant="outline">Back to Cases</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  if (patientCase.status !== 'Pending') {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/doctor/cases" className="inline-block mb-6">
            <Button variant="outline" className="border-border bg-transparent">
              ← Back to Cases
            </Button>
          </Link>

          <Card className="p-8 bg-card border border-border">
            <p className="text-lg font-semibold text-foreground mb-4">This case has already been reviewed</p>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Doctor Review</p>
                <p className="text-foreground">{patientCase.medicalAdvice}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Decision</p>
                <p className="text-lg font-semibold text-primary">{patientCase.decision}</p>
              </div>

              {patientCase.prescription && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Medicines</p>
                  <div className="space-y-2">
                    {patientCase.prescription.medicines.map((med) => (
                      <div key={med.id} className="p-3 bg-background rounded border border-border">
                        <p className="font-semibold text-foreground">{med.name}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {med.dosage} • {med.frequency} • {med.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const medicines = [];
    if (formData.medicine1Name) {
      medicines.push({
        id: `MED${Date.now()}1`,
        name: formData.medicine1Name,
        dosage: formData.medicine1Dosage,
        frequency: formData.medicine1Frequency,
        duration: formData.medicine1Duration,
        available: true,
      });
    }
    if (formData.medicine2Name) {
      medicines.push({
        id: `MED${Date.now()}2`,
        name: formData.medicine2Name,
        dosage: formData.medicine2Dosage,
        frequency: formData.medicine2Frequency,
        duration: formData.medicine2Duration,
        available: true,
      });
    }

    const prescription = medicines.length > 0 ? {
      id: `RX${Date.now()}`,
      caseId: patientCase.id,
      medicines,
      dosageInstructions: 'As per doctor recommendation',
    } : undefined;

    updateCase(patientCase.id, {
      status: formData.decision === 'Emergency referral' ? 'Emergency' : 'Reviewed',
      doctorName: doctor.name,
      medicalAdvice: formData.medicalAdvice,
      decision: formData.decision as 'Home care' | 'Scheduled hospital visit' | 'Emergency referral',
      prescription,
    });

    router.push('/doctor/cases');
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/doctor/cases" className="inline-block mb-6">
          <Button variant="outline" className="border-border bg-transparent">
            ← Back to Cases
          </Button>
        </Link>

        <div className="mb-6 flex items-center gap-3">
          <p className="text-sm font-mono text-muted-foreground">{patientCase.id}</p>
          <StatusBadge status={patientCase.status} />
          {patientCase.aiRiskLevel && <RiskBadge level={patientCase.aiRiskLevel} />}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Information */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-card border border-border sticky top-4">
              <h2 className="text-lg font-bold text-foreground mb-4">Patient Info</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Name</p>
                  <p className="text-foreground font-semibold">{patientCase.patientName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Age / Gender</p>
                  <p className="text-foreground font-semibold">{patientCase.age} / {patientCase.gender}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Village</p>
                  <p className="text-foreground font-semibold">{patientCase.village}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Submitted By</p>
                  <p className="text-foreground font-semibold">{patientCase.submittedBy}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm font-medium text-muted-foreground mb-3">Symptoms</p>
                <div className="flex flex-wrap gap-2">
                  {patientCase.symptoms.map((s) => (
                    <span key={s} className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm font-medium text-muted-foreground mb-3">Vitals</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">BP:</span>
                    <span className="text-foreground font-semibold">{patientCase.systolicBP}/{patientCase.diastolicBP}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Temp:</span>
                    <span className="text-foreground font-semibold">{patientCase.temperature}°C</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Review Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">Medical Review</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* AI Risk Review */}
                {patientCase.aiRiskLevel && (
                  <div className="p-4 bg-background rounded border border-border">
                    <p className="text-sm text-muted-foreground mb-4">
                      AI has suggested this case as the current risk level. The doctor may accept or override this suggestion.
                    </p>

                    <div className="space-y-3 mb-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="aiDecision"
                          checked={aiRiskReview.acceptAiSuggestion}
                          onChange={() => setAiRiskReview({ acceptAiSuggestion: true, overrideReason: '' })}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-foreground">Accept AI Suggestion</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="aiDecision"
                          checked={!aiRiskReview.acceptAiSuggestion}
                          onChange={() => setAiRiskReview({ ...aiRiskReview, acceptAiSuggestion: false })}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-foreground">Override AI Suggestion</span>
                      </label>
                    </div>

                    {!aiRiskReview.acceptAiSuggestion && (
                      <div>
                        <Label htmlFor="overrideReason" className="text-foreground text-sm">
                          Reason for Override
                        </Label>
                        <select
                          id="overrideReason"
                          value={aiRiskReview.overrideReason}
                          onChange={(e) => setAiRiskReview({ ...aiRiskReview, overrideReason: e.target.value })}
                          className="mt-2 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
                        >
                          <option value="">Select a reason</option>
                          <option value="Insufficient symptoms">Insufficient symptoms</option>
                          <option value="Patient history considered">Patient history considered</option>
                          <option value="False positive">False positive</option>
                          <option value="Clinical judgement">Clinical judgement</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {/* Medical Advice */}
                <div>
                  <Label htmlFor="medicalAdvice" className="text-foreground font-semibold">
                    Medical Advice *
                  </Label>
                  <textarea
                    id="medicalAdvice"
                    name="medicalAdvice"
                    value={formData.medicalAdvice}
                    onChange={handleInputChange}
                    placeholder="Provide your medical assessment and recommendations"
                    rows={4}
                    required
                    className="mt-2 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground"
                  />
                </div>

                {/* Medicines */}
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Prescription</h3>
                  
                  {/* Medicine 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-background rounded border border-border">
                    <div>
                      <Label htmlFor="medicine1Name" className="text-foreground text-sm">
                        Medicine 1 Name
                      </Label>
                      <Input
                        id="medicine1Name"
                        name="medicine1Name"
                        value={formData.medicine1Name}
                        onChange={handleInputChange}
                        placeholder="Medicine name"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine1Dosage" className="text-foreground text-sm">
                        Dosage
                      </Label>
                      <Input
                        id="medicine1Dosage"
                        name="medicine1Dosage"
                        value={formData.medicine1Dosage}
                        onChange={handleInputChange}
                        placeholder="e.g., 500mg"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine1Frequency" className="text-foreground text-sm">
                        Frequency
                      </Label>
                      <Input
                        id="medicine1Frequency"
                        name="medicine1Frequency"
                        value={formData.medicine1Frequency}
                        onChange={handleInputChange}
                        placeholder="e.g., Twice daily"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine1Duration" className="text-foreground text-sm">
                        Duration
                      </Label>
                      <Input
                        id="medicine1Duration"
                        name="medicine1Duration"
                        value={formData.medicine1Duration}
                        onChange={handleInputChange}
                        placeholder="e.g., 5 days"
                        className="mt-1 border-border"
                      />
                    </div>
                  </div>

                  {/* Medicine 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-background rounded border border-border">
                    <div>
                      <Label htmlFor="medicine2Name" className="text-foreground text-sm">
                        Medicine 2 Name
                      </Label>
                      <Input
                        id="medicine2Name"
                        name="medicine2Name"
                        value={formData.medicine2Name}
                        onChange={handleInputChange}
                        placeholder="Medicine name (optional)"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine2Dosage" className="text-foreground text-sm">
                        Dosage
                      </Label>
                      <Input
                        id="medicine2Dosage"
                        name="medicine2Dosage"
                        value={formData.medicine2Dosage}
                        onChange={handleInputChange}
                        placeholder="e.g., 500mg"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine2Frequency" className="text-foreground text-sm">
                        Frequency
                      </Label>
                      <Input
                        id="medicine2Frequency"
                        name="medicine2Frequency"
                        value={formData.medicine2Frequency}
                        onChange={handleInputChange}
                        placeholder="e.g., Twice daily"
                        className="mt-1 border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="medicine2Duration" className="text-foreground text-sm">
                        Duration
                      </Label>
                      <Input
                        id="medicine2Duration"
                        name="medicine2Duration"
                        value={formData.medicine2Duration}
                        onChange={handleInputChange}
                        placeholder="e.g., 5 days"
                        className="mt-1 border-border"
                      />
                    </div>
                  </div>
                </div>

                {/* Decision */}
                <div className="border-t border-border pt-6">
                  <Label htmlFor="decision" className="text-foreground font-semibold">
                    Clinical Decision *
                  </Label>
                  <select
                    id="decision"
                    name="decision"
                    value={formData.decision}
                    onChange={handleInputChange}
                    className="mt-2 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option>Home care</option>
                    <option>Scheduled hospital visit</option>
                    <option>Emergency referral</option>
                  </select>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-6">
                  <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Submit Review
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-border bg-transparent"
                    onClick={() => router.push('/doctor/cases')}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
