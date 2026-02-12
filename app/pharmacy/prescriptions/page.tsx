'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppContext } from '@/lib/AppContext';
import { mockCases, mockPrescriptions } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Mock pharmacy data for medicine availability
const INITIAL_PHARMACY_STOCK = {
  'Aspirin': [
    { pharmacy: 'Main Pharmacy - Daltonganj', available: true, quantity: 24 },
    { pharmacy: 'City Health Center', available: true, quantity: 15 },
    { pharmacy: 'Village Medical Store', available: false, quantity: 0 },
  ],
  'Amoxicillin': [
    { pharmacy: 'Main Pharmacy - Daltonganj', available: true, quantity: 8 },
    { pharmacy: 'City Health Center', available: false, quantity: 0 },
    { pharmacy: 'Village Medical Store', available: true, quantity: 12 },
  ],
  'Paracetamol': [
    { pharmacy: 'Main Pharmacy - Daltonganj', available: true, quantity: 45 },
    { pharmacy: 'City Health Center', available: true, quantity: 32 },
    { pharmacy: 'Village Medical Store', available: true, quantity: 18 },
  ],
  'Metformin': [
    { pharmacy: 'Main Pharmacy - Daltonganj', available: true, quantity: 6 },
    { pharmacy: 'City Health Center', available: true, quantity: 3 },
    { pharmacy: 'Village Medical Store', available: false, quantity: 0 },
  ],
};

// Mock prebook requests
interface PrebookRequest {
  id: string;
  medicineName: string;
  patientName: string;
  healthWorkerName: string;
  requiredQuantity: number;
  status: 'Pending' | 'Confirmed' | 'Rejected';
  expectedAvailabilityDate?: string;
}

const MOCK_PHARMACY_STOCK = INITIAL_PHARMACY_STOCK;

export default function PrescriptionsPage() {
  const { setCases, cases, userRole } = useAppContext();
  
  // Pharmacist inventory management
  const [pharmacyStock, setPharmacyStock] = useState(INITIAL_PHARMACY_STOCK);
  const [inventoryEdits, setInventoryEdits] = useState<Record<string, number>>({});
  const [prebookRequests, setPrebookRequests] = useState<PrebookRequest[]>([
    {
      id: '1',
      medicineName: 'Aspirin',
      patientName: 'Ramesh Kumar',
      healthWorkerName: 'Priya Sharma',
      requiredQuantity: 20,
      status: 'Pending',
    },
    {
      id: '2',
      medicineName: 'Metformin',
      patientName: 'Geeta Singh',
      healthWorkerName: 'Arun Patel',
      requiredQuantity: 30,
      status: 'Pending',
    },
  ]);
  const [respondingRequestId, setRespondingRequestId] = useState<string | null>(null);
  const [responseForm, setResponseForm] = useState({
    expectedDate: '',
  });

  // Health worker search functionality
  const [searchMedicine, setSearchMedicine] = useState('');
  const [searchResults, setSearchResults] = useState<typeof INITIAL_PHARMACY_STOCK[string] | null>(null);
  const [showPrebookModal, setShowPrebookModal] = useState(false);
  const [prebookPharmacy, setPrebookPharmacy] = useState('');
  const [prebookForm, setPrebookForm] = useState({
    patientName: '',
    patientMobileNumber: '',
    requiredQuantity: '',
  });
  const [prebookStatus, setPrebookStatus] = useState<Record<string, string>>({});

  useEffect(() => {
    if (cases.length === 0) {
      setCases(mockCases);
    }
  }, [cases.length, setCases]);

  const handleMedicineSearch = () => {
    const medicine = searchMedicine.trim().toLowerCase();
    const results = Object.entries(pharmacyStock).find(
      ([key]) => key.toLowerCase() === medicine
    );
    
    if (results) {
      setSearchResults(results[1]);
    } else {
      setSearchResults(null);
    }
  };

  const handleInventoryUpdate = (medicine: string, quantity: number) => {
    setInventoryEdits((prev) => ({
      ...prev,
      [medicine]: quantity,
    }));
  };

  const handleSaveInventory = (medicine: string) => {
    const newQuantity = inventoryEdits[medicine];
    if (newQuantity !== undefined && newQuantity >= 0) {
      setPharmacyStock((prev) => ({
        ...prev,
        [medicine]: prev[medicine].map((item) => ({
          ...item,
          quantity: newQuantity,
          available: newQuantity > 0,
        })),
      }));
      setInventoryEdits((prev) => {
        const copy = { ...prev };
        delete copy[medicine];
        return copy;
      });
    }
  };

  const handleRespondRequest = (requestId: string) => {
    if (responseForm.expectedDate) {
      setPrebookRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, status: 'Confirmed', expectedAvailabilityDate: responseForm.expectedDate }
            : r
        )
      );
      setRespondingRequestId(null);
      setResponseForm({ expectedDate: '' });
    }
  };

  const handleRejectRequest = (requestId: string) => {
    setPrebookRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'Rejected' } : r
      )
    );
    setRespondingRequestId(null);
    setResponseForm({ expectedDate: '' });
  };

  const handlePrebookSubmit = () => {
    if (prebookForm.patientName && prebookForm.patientMobileNumber && prebookForm.requiredQuantity) {
      const prebookKey = `${searchMedicine}-${prebookForm.patientName}`;
      setPrebookStatus((prev) => ({
        ...prev,
        [prebookKey]: 'Prebooking Requested',
      }));
      
      // Add to prebook requests for pharmacist view
      const newRequest: PrebookRequest = {
        id: Date.now().toString(),
        medicineName: searchMedicine,
        patientName: prebookForm.patientName,
        healthWorkerName: 'Current CHW',
        requiredQuantity: parseInt(prebookForm.requiredQuantity),
        status: 'Pending',
      };
      setPrebookRequests((prev) => [...prev, newRequest]);
      
      setShowPrebookModal(false);
      setPrebookForm({ patientName: '', patientMobileNumber: '', requiredQuantity: '' });
    }
  };

  const prescriptionsWithCases = mockPrescriptions.map((p) => ({
    ...p,
    case: cases.find((c) => c.id === p.caseId),
  }));

  const activePrescriptions = prescriptionsWithCases.filter((p) => p.case && p.case.status === 'Reviewed');
  const emergencyPrescriptions = prescriptionsWithCases.filter((p) => p.case && p.case.status === 'Emergency');

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {userRole === 'Pharmacy' ? 'Pharmacy Management' : 'Prescription List'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'Pharmacy'
              ? 'Manage medicine inventory and prebook requests'
              : 'View and update medicine availability'}
          </p>
        </div>

        {/* PHARMACIST VIEW: Inventory Management */}
        {userRole === 'Pharmacy' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Medicine Inventory Management</h2>
              <p className="text-sm text-muted-foreground mb-6">Enter and update medicine stock quantities</p>

              <div className="space-y-4">
                {Object.entries(pharmacyStock).map(([medicineName, locations]) => {
                  const avgQuantity = Math.round(
                    locations.reduce((sum, loc) => sum + loc.quantity, 0) / locations.length
                  );
                  const currentQuantity = inventoryEdits[medicineName] ?? avgQuantity;

                  return (
                    <div
                      key={medicineName}
                      className="p-4 bg-background border border-border rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{medicineName}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Current Average Quantity: {avgQuantity} units
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                        <div className="flex items-center gap-2">
                          <Label htmlFor={`qty-${medicineName}`} className="text-foreground text-sm">
                            New Qty:
                          </Label>
                          <Input
                            id={`qty-${medicineName}`}
                            type="number"
                            value={currentQuantity}
                            onChange={(e) =>
                              handleInventoryUpdate(medicineName, parseInt(e.target.value) || 0)
                            }
                            className="w-20 border-border"
                            min="0"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleSaveInventory(medicineName)}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
                          >
                            Save
                          </Button>
                          <div
                            className={`px-3 py-2 rounded text-sm font-medium ${
                              currentQuantity > 0
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {currentQuantity > 0 ? 'Available' : 'Not Available'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        )}

        {/* HEALTH WORKER VIEW: Medicine Availability Search Section */}
        {userRole === 'Health Worker' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Medicine Availability Search</h2>
              <p className="text-sm text-muted-foreground mb-4">Check medicine availability across pharmacies and prebook if needed</p>
            
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex-1">
                  <Label htmlFor="medicine-search" className="text-foreground text-sm mb-2 block">
                    Search Medicine
                  </Label>
                  <Input
                    id="medicine-search"
                    value={searchMedicine}
                    onChange={(e) => setSearchMedicine(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleMedicineSearch()}
                    placeholder="Enter medicine name"
                    className="border-border"
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handleMedicineSearch}
                    className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Search
                  </Button>
                </div>
              </div>

              {/* Search Results */}
              {searchResults && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    Availability for "{searchMedicine}" across pharmacies:
                  </p>
                  {searchResults.map((result, idx) => (
                  <div key={idx} className="p-4 bg-background border border-border rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xl ${result.available ? 'text-green-600' : 'text-red-600'}`}>●</span>
                        <p className="font-semibold text-foreground">{result.pharmacy}</p>
                      </div>
                      {result.available ? (
                        <div className="flex flex-col gap-1">
                          <p className="text-sm text-primary font-medium">Available</p>
                          <p className="text-xs text-muted-foreground">Remaining: {result.quantity} units</p>
                        </div>
                      ) : (
                        <p className="text-sm text-red-600 font-medium">Not Available</p>
                      )}
                    </div>
                    {!result.available && (
                      <div className="w-full sm:w-auto">
                        {prebookStatus[`${searchMedicine}-${prebookForm.patientName}`] ? (
                          <div className="px-4 py-2 bg-green-100 text-green-800 rounded text-sm font-medium text-center">
                            Prebooking Requested
                          </div>
                        ) : (
                          <Button
                            onClick={() => {
                              setPrebookPharmacy(result.pharmacy);
                              setShowPrebookModal(true);
                            }}
                            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-sm"
                          >
                            Prebook Medicine
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                  ))}
                </div>
              )}

              {/* No results message */}
              {searchMedicine && searchResults === null && (
                <div className="p-4 bg-background border border-border rounded text-center">
                  <p className="text-muted-foreground text-sm">Medicine not found. Try searching for: Aspirin, Amoxicillin, Paracetamol, or Metformin</p>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Prebook Modal */}
        {showPrebookModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md bg-card border border-border">
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Prebook Medicine</h3>
                <p className="text-sm text-muted-foreground mb-4">Pharmacy: {prebookPharmacy}</p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <Label htmlFor="prebook-patient-name" className="text-foreground text-sm">
                      Patient Name
                    </Label>
                    <Input
                      id="prebook-patient-name"
                      value={prebookForm.patientName}
                      onChange={(e) => setPrebookForm({ ...prebookForm, patientName: e.target.value })}
                      placeholder="Enter patient name"
                      className="mt-1 border-border"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="prebook-mobile" className="text-foreground text-sm">
                      Patient Mobile Number
                    </Label>
                    <Input
                      id="prebook-mobile"
                      value={prebookForm.patientMobileNumber}
                      onChange={(e) => setPrebookForm({ ...prebookForm, patientMobileNumber: e.target.value })}
                      placeholder="Enter 10-digit mobile number"
                      className="mt-1 border-border"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="prebook-quantity" className="text-foreground text-sm">
                      Required Quantity
                    </Label>
                    <Input
                      id="prebook-quantity"
                      type="number"
                      value={prebookForm.requiredQuantity}
                      onChange={(e) => setPrebookForm({ ...prebookForm, requiredQuantity: e.target.value })}
                      placeholder="Enter quantity"
                      className="mt-1 border-border"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      setShowPrebookModal(false);
                      setPrebookForm({ patientName: '', patientMobileNumber: '', requiredQuantity: '' });
                    }}
                    className="flex-1 bg-muted text-muted-foreground hover:bg-muted/80"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handlePrebookSubmit}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Prebook
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* PHARMACIST VIEW: Prebooking Requests */}
        {userRole === 'Pharmacy' && (
          <div className="mb-8">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">Prebooking Requests</h2>
              
              {prebookRequests.length === 0 ? (
                <p className="text-muted-foreground text-sm">No prebook requests</p>
              ) : (
                <div className="space-y-4">
                  {prebookRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-4 bg-background border border-border rounded"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Patient Name</p>
                          <p className="font-semibold text-foreground">{request.patientName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Medicine</p>
                          <p className="font-semibold text-foreground">{request.medicineName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Health Worker</p>
                          <p className="text-sm text-foreground">{request.healthWorkerName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Requested Quantity</p>
                          <p className="text-sm text-foreground">{request.requiredQuantity} units</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-medium px-3 py-1 rounded ${
                              request.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : request.status === 'Confirmed'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {request.status}
                          </span>
                          {request.expectedAvailabilityDate && (
                            <span className="text-sm text-muted-foreground">
                              Expected: {request.expectedAvailabilityDate}
                            </span>
                          )}
                        </div>

                        {request.status === 'Pending' && (
                          <div>
                            {respondingRequestId === request.id ? (
                              <div className="flex gap-2 items-end">
                                <div>
                                  <Label htmlFor={`date-${request.id}`} className="text-foreground text-xs">
                                    Expected Date
                                  </Label>
                                  <Input
                                    id={`date-${request.id}`}
                                    type="date"
                                    value={responseForm.expectedDate}
                                    onChange={(e) =>
                                      setResponseForm({ expectedDate: e.target.value })
                                    }
                                    className="mt-1 border-border w-32"
                                  />
                                </div>
                                <Button
                                  onClick={() => handleRespondRequest(request.id)}
                                  className="bg-green-600 text-white hover:bg-green-700 text-sm"
                                >
                                  Confirm
                                </Button>
                                <Button
                                  onClick={() => handleRejectRequest(request.id)}
                                  className="bg-red-600 text-white hover:bg-red-700 text-sm"
                                >
                                  Reject
                                </Button>
                                <Button
                                  onClick={() => setRespondingRequestId(null)}
                                  className="bg-muted text-muted-foreground hover:bg-muted/80 text-sm"
                                >
                                  Cancel
                                </Button>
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
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Emergency Prescriptions - Only show for Health Worker */}
        {userRole === 'Health Worker' && emergencyPrescriptions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Emergency Cases ({emergencyPrescriptions.length})</h2>
            <div className="space-y-4">
              {emergencyPrescriptions.map((p) => (
                <Card key={p.id} className="p-6 bg-red-50 border border-red-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-red-900">{p.case?.patientName}</p>
                      <p className="text-sm text-red-700 mt-1">
                        Emergency referral - {p.medicines.length} medicine{p.medicines.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <Link href={`/pharmacy/prescription/${p.id}`}>
                      <Button className="bg-red-600 text-white hover:bg-red-700">
                        View
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Prescriptions - Only show for Health Worker */}
        {userRole === 'Health Worker' && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Active Prescriptions ({activePrescriptions.length})</h2>
            {activePrescriptions.length === 0 ? (
              <Card className="p-8 bg-card border border-border text-center">
                <p className="text-muted-foreground">No prescriptions available</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {activePrescriptions.map((p) => (
                  <Card key={p.id} className="p-6 bg-card border border-border hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-lg font-bold text-foreground">{p.case?.patientName}</p>
                        <div className="flex flex-wrap gap-2 mt-2 text-sm text-muted-foreground">
                          <span>Age: {p.case?.age}</span>
                          <span>•</span>
                          <span>Village: {p.case?.village}</span>
                        </div>
                        <p className="text-sm font-mono text-muted-foreground mt-2">{p.id}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-2">
                          {p.medicines.length} medicine{p.medicines.length !== 1 ? 's' : ''}
                        </p>
                        <Link href={`/pharmacy/prescription/${p.id}`}>
                          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                            Manage
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
