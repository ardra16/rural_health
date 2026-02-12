'use client';

import React from "react"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const SYMPTOMS = [
  'Fever',
  'Cough',
  'Fatigue',
  'Headache',
  'Sore throat',
  'Dizziness',
  'Chest pain',
  'Shortness of breath',
  'Body ache',
  'Nausea',
  'Diarrhea',
  'Rash',
];

const VILLAGES = ['Daltonganj', 'Chainpur', 'Medhnagar', 'Rohtas', 'Other'];

export default function NewCasePage() {
  const router = useRouter();
  const { cases, setCases } = useAppContext();
  const chw = mockUsers.chw;

  const [formData, setFormData] = useState({
    patientName: '',
    mobileNumber: '',
    age: '',
    gender: 'Male' as const,
    village: 'Daltonganj',
    selectedSymptoms: [] as string[],
    otherSymptomsCheckbox: false,
    otherSymptomsText: '',
    systolicBP: '',
    diastolicBP: '',
    temperature: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' || name === 'systolicBP' || name === 'diastolicBP' || name === 'temperature' ? parseFloat(value) || '' : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSymptomChange = (symptom: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedSymptoms: prev.selectedSymptoms.includes(symptom)
        ? prev.selectedSymptoms.filter((s) => s !== symptom)
        : [...prev.selectedSymptoms, symptom],
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.patientName.trim()) newErrors.patientName = 'Patient name is required';
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number is required';
    if (formData.mobileNumber.trim() && !/^\d{10}$/.test(formData.mobileNumber.trim())) newErrors.mobileNumber = 'Mobile number must be 10 digits';
    if (!formData.age || formData.age < 0) newErrors.age = 'Valid age is required';
    if (!formData.systolicBP || formData.systolicBP < 0) newErrors.systolicBP = 'Valid BP reading is required';
    if (!formData.diastolicBP || formData.diastolicBP < 0) newErrors.diastolicBP = 'Valid BP reading is required';
    if (!formData.temperature || formData.temperature < 35) newErrors.temperature = 'Valid temperature is required';
    if (formData.selectedSymptoms.length === 0) newErrors.selectedSymptoms = 'Select at least one symptom';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newCase = {
      id: `CASE${String(cases.length + 1).padStart(3, '0')}`,
      patientName: formData.patientName,
      age: Number(formData.age),
      gender: formData.gender as 'Male' | 'Female' | 'Other',
      village: formData.village,
      symptoms: formData.selectedSymptoms,
      systolicBP: Number(formData.systolicBP),
      diastolicBP: Number(formData.diastolicBP),
      temperature: Number(formData.temperature),
      submittedBy: `${chw.name} (${chw.role})`,
      submittedAt: new Date().toISOString(),
      status: 'Pending' as const,
      aiRiskLevel: calculateRiskLevel(formData.selectedSymptoms, Number(formData.temperature), Number(formData.systolicBP)),
    };

    setCases([...cases, newCase]);
    router.push('/chw/cases');
  };

  const calculateRiskLevel = (symptoms: string[], temp: number, systolic: number) => {
    const highRiskSymptoms = ['Chest pain', 'Shortness of breath'];
    const hasHighRiskSymptom = symptoms.some((s) => highRiskSymptoms.includes(s));
    const hasHighTemp = temp > 39;
    const hasHighBP = systolic > 160;

    if (hasHighRiskSymptom || (hasHighTemp && hasHighBP)) return 'High';
    if (hasHighTemp || hasHighBP) return 'Medium';
    return 'Low';
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Submit New Patient Case</h1>
          <p className="text-muted-foreground">Fill in the patient details and symptoms</p>
        </div>

        <Card className="p-6 bg-card border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Information */}
            <div className="border-b border-border pb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Patient Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patientName" className="text-foreground">
                    Patient Name *
                  </Label>
                  <Input
                    id="patientName"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleInputChange}
                    placeholder="Full name"
                    className="mt-1 border-border"
                  />
                  {errors.patientName && <p className="text-destructive text-sm mt-1">{errors.patientName}</p>}
                </div>
                <div>
                  <Label htmlFor="mobileNumber" className="text-foreground">
                    Patient Mobile Number *
                  </Label>
                  <Input
                    id="mobileNumber"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    placeholder="Enter 10-digit mobile number"
                    className="mt-1 border-border"
                  />
                  {errors.mobileNumber && <p className="text-destructive text-sm mt-1">{errors.mobileNumber}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor="age" className="text-foreground">
                    Age *
                  </Label>
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="Age"
                    className="mt-1 border-border"
                  />
                  {errors.age && <p className="text-destructive text-sm mt-1">{errors.age}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor="gender" className="text-foreground">
                    Gender
                  </Label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="mt-1 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="village" className="text-foreground">
                    Village
                  </Label>
                  <select
                    id="village"
                    name="village"
                    value={formData.village}
                    onChange={handleInputChange}
                    className="mt-1 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    {VILLAGES.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Symptoms */}
            <div className="border-b border-border pb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Symptoms (Select all that apply) *</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SYMPTOMS.map((symptom) => (
                  <label key={symptom} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.selectedSymptoms.includes(symptom)}
                      onChange={() => handleSymptomChange(symptom)}
                      className="w-4 h-4 rounded border-border accent-primary"
                    />
                    <span className="text-foreground">{symptom}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.otherSymptomsCheckbox}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherSymptomsCheckbox: e.target.checked,
                        otherSymptomsText: e.target.checked ? prev.otherSymptomsText : '',
                      }));
                    }}
                    className="w-4 h-4 rounded border-border accent-primary"
                  />
                  <span className="text-foreground">Other symptoms not listed</span>
                </label>
              </div>

              {formData.otherSymptomsCheckbox && (
                <div className="mt-4">
                  <Label htmlFor="otherSymptomsText" className="text-foreground">
                    Describe Other Symptoms
                  </Label>
                  <textarea
                    id="otherSymptomsText"
                    name="otherSymptomsText"
                    value={formData.otherSymptomsText}
                    onChange={handleInputChange}
                    placeholder="Enter symptoms not listed above"
                    className="mt-1 w-full px-3 py-2 border border-border rounded-md bg-background text-foreground min-h-24 resize-none"
                  />
                </div>
              )}

              {errors.selectedSymptoms && <p className="text-destructive text-sm mt-2">{errors.selectedSymptoms}</p>}
            </div>



            {/* Vitals */}
            <div className="border-b border-border pb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Basic Vitals</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="systolicBP" className="text-foreground">
                    Systolic BP (mmHg) *
                  </Label>
                  <Input
                    id="systolicBP"
                    name="systolicBP"
                    type="number"
                    value={formData.systolicBP}
                    onChange={handleInputChange}
                    placeholder="120"
                    className="mt-1 border-border"
                  />
                  {errors.systolicBP && <p className="text-destructive text-sm mt-1">{errors.systolicBP}</p>}
                </div>
                <div>
                  <Label htmlFor="diastolicBP" className="text-foreground">
                    Diastolic BP (mmHg) *
                  </Label>
                  <Input
                    id="diastolicBP"
                    name="diastolicBP"
                    type="number"
                    value={formData.diastolicBP}
                    onChange={handleInputChange}
                    placeholder="80"
                    className="mt-1 border-border"
                  />
                  {errors.diastolicBP && <p className="text-destructive text-sm mt-1">{errors.diastolicBP}</p>}
                </div>
                <div>
                  <Label htmlFor="temperature" className="text-foreground">
                    Temperature (°C) *
                  </Label>
                  <Input
                    id="temperature"
                    name="temperature"
                    type="number"
                    step="0.1"
                    value={formData.temperature}
                    onChange={handleInputChange}
                    placeholder="37.0"
                    className="mt-1 border-border"
                  />
                  {errors.temperature && <p className="text-destructive text-sm mt-1">{errors.temperature}</p>}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Submit Case
              </Button>
              <Button
                type="button"
                variant="outline"
                className="border-border bg-transparent"
                onClick={() => router.push('/chw/dashboard')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
