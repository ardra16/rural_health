'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockUsers, mockPrescriptions } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Mock medicines inventory
const INITIAL_MEDICINES = [
  { name: 'Aspirin', quantity: 24, available: true },
  { name: 'Amoxicillin', quantity: 8, available: true },
  { name: 'Paracetamol', quantity: 45, available: true },
  { name: 'Metformin', quantity: 6, available: true },
];

// Mock prebook requests
interface PrebookRequest {
  id: string;
  medicineName: string;
  quantity: number;
  patientName: string;
  healthWorkerName: string;
  status: 'Pending' | 'Confirmed' | 'Rejected';
  expectedDate?: string;
}

export default function PharmacyDashboard() {
  const { setCases, cases, userRole } = useAppContext();
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [editingMedicine, setEditingMedicine] = useState<Record<string, number>>({});
  const [prebookRequests, setPrebookRequests] = useState<PrebookRequest[]>([
    {
      id: '1',
      medicineName: 'Aspirin',
      quantity: 20,
      patientName: 'Ramesh Kumar',
      healthWorkerName: 'Priya Sharma',
      status: 'Pending',
    },
    {
      id: '2',
      medicineName: 'Metformin',
      quantity: 30,
      patientName: 'Geeta Singh',
      healthWorkerName: 'Arun Patel',
      status: 'Pending',
    },
  ]);
  const [respondingRequestId, setRespondingRequestId] = useState<string | null>(null);
  const [responseDate, setResponseDate] = useState('');
  const [searchMedicine, setSearchMedicine] = useState('');
  const [searchResults, setSearchResults] = useState<typeof INITIAL_MEDICINES | null>(null);

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const handleUpdateStock = (medicineName: string) => {
    const newQuantity = editingMedicine[medicineName];
    if (newQuantity !== undefined && newQuantity >= 0) {
      setMedicines((prev) =>
        prev.map((m) =>
          m.name === medicineName
            ? { ...m, quantity: newQuantity, available: newQuantity > 0 }
            : m
        )
      );
      setEditingMedicine((prev) => {
        const copy = { ...prev };
        delete copy[medicineName];
        return copy;
      });
    }
  };

  const handleRespondRequest = (requestId: string) => {
    if (responseDate) {
      setPrebookRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, status: 'Confirmed', expectedDate: responseDate }
            : r
        )
      );
      setRespondingRequestId(null);
      setResponseDate('');
    }
  };

  const handleRejectRequest = (requestId: string) => {
    setPrebookRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'Rejected' } : r
      )
    );
    setRespondingRequestId(null);
    setResponseDate('');
  };

  const handleSearchMedicine = () => {
    const medicine = searchMedicine.trim().toLowerCase();
    const results = medicines.filter((m) =>
      m.name.toLowerCase().includes(medicine)
    );
    setSearchResults(results.length > 0 ? results : null);
  };

  const pharmacy = mockUsers.pharmacy;
  const prescriptionsWithCases = mockPrescriptions.map((p) => ({
    ...p,
    case: cases.find((c) => c.id === p.caseId),
  }));

  const pendingPrescriptions = prescriptionsWithCases.filter((p) => p.case && p.case.status === 'Reviewed');
  const allMedicines = prescriptionsWithCases.flatMap((p) => p.medicines);
  const availableMedicines = allMedicines.filter((m) => m.available).length;
  const totalMedicines = allMedicines.length;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {userRole === 'Pharmacy' ? 'Pharmacy Dashboard' : 'Health Worker Dashboard'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'Pharmacy'
              ? `Welcome, ${pharmacy.name} - ${pharmacy.location}`
              : 'Search and manage medicine availability'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Active Prescriptions</div>
            <div className="text-4xl font-bold text-primary">{pendingPrescriptions.length}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Available Medicines</div>
            <div className="text-4xl font-bold text-emerald-600">{availableMedicines}/{totalMedicines}</div>
          </Card>
          <Card className="p-6 bg-card border border-border">
            <div className="text-sm font-medium text-muted-foreground mb-2">Total Medicines</div>
            <div className="text-4xl font-bold text-accent">{totalMedicines}</div>
          </Card>
        </div>

        <div className="flex gap-3 mb-8">
          {userRole === 'Pharmacy' && (
            <Link href="/pharmacy/prescriptions">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Manage Prescriptions
              </Button>
            </Link>
          )}
        </div>

        {/* PHARMACIST VIEW: Medicine Inventory Management */}
        {userRole === 'Pharmacy' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Medicine Inventory Management</h2>
              <div className="space-y-3">
                {medicines.map((medicine) => {
                  const currentQuantity = editingMedicine[medicine.name] ?? medicine.quantity;

                  return (
                    <div
                      key={medicine.name}
                      className="p-4 bg-background border border-border rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{medicine.name}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-lg ${medicine.available ? 'text-green-600' : 'text-red-600'}`}>
                            ●
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              medicine.available
                                ? 'text-green-600'
                                : 'text-red-600'
                            }`}
                          >
                            {medicine.available ? 'Available' : 'Not Available'}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                        <div className="flex items-center gap-2">
                          <Label htmlFor={`qty-${medicine.name}`} className="text-foreground text-sm">
                            Quantity:
                          </Label>
                          <Input
                            id={`qty-${medicine.name}`}
                            type="number"
                            value={currentQuantity}
                            onChange={(e) =>
                              setEditingMedicine((prev) => ({
                                ...prev,
                                [medicine.name]: parseInt(e.target.value) || 0,
                              }))
                            }
                            className="w-24 border-border"
                            min="0"
                          />
                        </div>
                        <Button
                          onClick={() => handleUpdateStock(medicine.name)}
                          className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
                        >
                          Update Stock
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        )}

        {/* PHARMACIST VIEW: Prebooking Requests */}
        {userRole === 'Pharmacy' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Prebooking Requests from Health Workers</h2>
              {prebookRequests.length === 0 ? (
                <p className="text-muted-foreground text-sm">No prebook requests</p>
              ) : (
                <div className="space-y-4">
                  {prebookRequests.map((request) => (
                    <div key={request.id} className="p-4 bg-background border border-border rounded">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Medicine Name</p>
                          <p className="font-semibold text-foreground mt-1">{request.medicineName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Requested Quantity</p>
                          <p className="font-semibold text-foreground mt-1">{request.quantity} units</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Patient Name</p>
                          <p className="font-semibold text-foreground mt-1">{request.patientName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Health Worker</p>
                          <p className="text-sm text-foreground mt-1">{request.healthWorkerName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <span
                            className={`inline-block mt-1 text-sm font-medium px-3 py-1 rounded ${
                              request.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : request.status === 'Confirmed'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {request.status}
                          </span>
                        </div>
                        {request.expectedDate && (
                          <div>
                            <p className="text-xs text-muted-foreground">Expected Date</p>
                            <p className="text-sm text-foreground mt-1">{request.expectedDate}</p>
                          </div>
                        )}
                      </div>

                      {request.status === 'Pending' && (
                        <div className="border-t border-border pt-4">
                          {respondingRequestId === request.id ? (
                            <div className="flex flex-col sm:flex-row gap-3 items-end">
                              <div className="flex-1">
                                <Label htmlFor={`date-${request.id}`} className="text-foreground text-sm">
                                  Expected Availability Date
                                </Label>
                                <Input
                                  id={`date-${request.id}`}
                                  type="date"
                                  value={responseDate}
                                  onChange={(e) => setResponseDate(e.target.value)}
                                  className="mt-1 border-border w-full"
                                />
                              </div>
                              <div className="flex gap-2 w-full sm:w-auto">
                                <Button
                                  onClick={() => handleRespondRequest(request.id)}
                                  className="flex-1 sm:flex-initial bg-green-600 text-white hover:bg-green-700 text-sm"
                                >
                                  Confirm
                                </Button>
                                <Button
                                  onClick={() => handleRejectRequest(request.id)}
                                  className="flex-1 sm:flex-initial bg-red-600 text-white hover:bg-red-700 text-sm"
                                >
                                  Reject
                                </Button>
                                <Button
                                  onClick={() => {
                                    setRespondingRequestId(null);
                                    setResponseDate('');
                                  }}
                                  className="flex-1 sm:flex-initial bg-muted text-muted-foreground hover:bg-muted/80 text-sm"
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <Button
                              onClick={() => setRespondingRequestId(request.id)}
                              className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
                            >
                              Respond
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {/* HEALTH WORKER VIEW: Search Medicine Availability */}
        {userRole === 'Health Worker' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Search Medicine Availability</h2>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex-1">
                  <Label htmlFor="medicine-search" className="text-foreground text-sm mb-2 block">
                    Medicine Name
                  </Label>
                  <Input
                    id="medicine-search"
                    value={searchMedicine}
                    onChange={(e) => setSearchMedicine(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchMedicine()}
                    placeholder="Search medicine..."
                    className="border-border"
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={handleSearchMedicine}
                    className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Search
                  </Button>
                </div>
              </div>

              {searchResults && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground">
                    Found {searchResults.length} medicine(s):
                  </p>
                  {searchResults.map((medicine) => (
                    <div
                      key={medicine.name}
                      className="p-4 bg-background border border-border rounded flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <span className={`text-lg ${medicine.available ? 'text-green-600' : 'text-red-600'}`}>
                          ●
                        </span>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{medicine.name}</p>
                          {medicine.available && (
                            <p className="text-xs text-muted-foreground">
                              Available: {medicine.quantity} units
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-sm font-medium px-3 py-1 rounded ${
                          medicine.available
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {medicine.available ? 'Available' : 'Not Available'}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {searchMedicine && !searchResults && (
                <div className="p-4 bg-background border border-border rounded text-center">
                  <p className="text-muted-foreground text-sm">No medicines found matching "{searchMedicine}"</p>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* PHARMACIST VIEW: Recent Prescriptions */}
        {userRole === 'Pharmacy' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Recent Prescriptions</h2>
              <div className="space-y-3">
                {pendingPrescriptions.length > 0 ? (
                  pendingPrescriptions.slice(0, 5).map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                      <div>
                        <p className="font-medium text-foreground">{p.case?.patientName}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {p.medicines.length} medicine{p.medicines.length !== 1 ? 's' : ''} prescribed
                        </p>
                      </div>
                      <Link href={`/pharmacy/prescription/${p.id}`}>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          View
                        </Button>
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-8">No prescriptions available</p>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
