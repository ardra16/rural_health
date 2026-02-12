'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockPrescriptions } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface PageProps {
  params: {
    id: string;
  };
}

export default function PrescriptionDetailsPage({ params }: PageProps) {
  const { setCases, cases } = useAppContext();
  const [medicineAvailability, setMedicineAvailability] = useState<Record<string, boolean>>({});
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const prescription = mockPrescriptions.find((p) => p.id === params.id);
  const patientCase = prescription ? cases.find((c) => c.id === prescription.caseId) : null;

  useEffect(() => {
    if (prescription) {
      const availability: Record<string, boolean> = {};
      prescription.medicines.forEach((med) => {
        availability[med.id] = med.available;
      });
      setMedicineAvailability(availability);
    }
  }, [prescription]);

  if (!prescription || !patientCase) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border border-border text-center">
            <p className="text-muted-foreground mb-4">Prescription not found</p>
            <Link href="/pharmacy/prescriptions">
              <Button variant="outline">Back to Prescriptions</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const toggleMedicineAvailability = (medicineId: string) => {
    setMedicineAvailability((prev) => ({
      ...prev,
      [medicineId]: !prev[medicineId],
    }));
  };

  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const allAvailable = prescription.medicines.every((med) => medicineAvailability[med.id]);
  const noneAvailable = prescription.medicines.every((med) => !medicineAvailability[med.id]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/pharmacy/prescriptions" className="inline-block mb-6">
          <Button variant="outline" className="border-border bg-transparent">
            ← Back to Prescriptions
          </Button>
        </Link>

        {showSaved && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-300 rounded-lg">
            <p className="text-emerald-800 font-medium">Availability saved successfully!</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Info */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-card border border-border sticky top-4">
              <h2 className="text-lg font-bold text-foreground mb-4">Patient Info</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Name</p>
                  <p className="font-semibold text-foreground">{patientCase.patientName}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Age</p>
                  <p className="font-semibold text-foreground">{patientCase.age} years</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Gender</p>
                  <p className="font-semibold text-foreground">{patientCase.gender}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Village</p>
                  <p className="font-semibold text-foreground">{patientCase.village}</p>
                </div>
                <div className="pt-3 border-t border-border">
                  <p className="text-xs font-medium text-muted-foreground">Case ID</p>
                  <p className="font-mono text-sm text-foreground">{patientCase.id}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Medicines */}
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Medicines</h2>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="font-bold text-lg">
                    <span className={allAvailable ? 'text-emerald-600' : noneAvailable ? 'text-red-600' : 'text-amber-600'}>
                      {prescription.medicines.filter((m) => medicineAvailability[m.id]).length}/{prescription.medicines.length}
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {prescription.medicines.map((medicine) => {
                  const isAvailable = medicineAvailability[medicine.id];
                  return (
                    <div
                      key={medicine.id}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        isAvailable
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-red-50 border-red-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="font-bold text-lg text-foreground">{medicine.name}</p>
                          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                            <p>Dosage: {medicine.dosage}</p>
                            <p>Frequency: {medicine.frequency}</p>
                            <p>Duration: {medicine.duration}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => toggleMedicineAvailability(medicine.id)}
                          className={`px-4 py-2 rounded font-medium text-sm whitespace-nowrap transition-colors ${
                            isAvailable
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'bg-red-600 text-white hover:bg-red-700'
                          }`}
                        >
                          {isAvailable ? 'Available' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-sm font-medium text-muted-foreground mb-3">Dosage Instructions</p>
                <p className="text-foreground">{prescription.dosageInstructions}</p>
              </div>

              <div className="flex gap-3 mt-6 pt-6 border-t border-border">
                <Button
                  onClick={handleSave}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Save Changes
                </Button>
                <Link href="/pharmacy/prescriptions">
                  <Button variant="outline" className="border-border bg-transparent">
                    Done
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
