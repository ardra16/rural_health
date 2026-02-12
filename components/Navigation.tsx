'use client';

import { useAppContext } from '@/lib/AppContext';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const { userRole, setUserRole } = useAppContext();

  const handleRoleChange = (role: 'CHW' | 'Doctor' | 'Pharmacy') => {
    setUserRole(role);
  };

  return (
    <header className="bg-sidebar text-sidebar-foreground shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-sm font-bold">
              RC
            </div>
            <h1 className="text-xl font-bold">RuralCare Portal</h1>
          </div>
          <span className="text-sm font-medium bg-sidebar-accent text-sidebar-accent-foreground px-3 py-1 rounded-full">
            {userRole === 'CHW' && 'Health Worker - Medicine Search'}
            {userRole === 'Doctor' && 'Doctor'}
            {userRole === 'Pharmacy' && 'Pharmacist - Inventory'}
          </span>
        </div>

        <nav className="flex gap-2 flex-wrap">
          {userRole === 'CHW' && (
            <>
              <Link href="/chw/dashboard">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  Dashboard
                </Button>
              </Link>
              <Link href="/chw/new-case">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  New Case
                </Button>
              </Link>
              <Link href="/chw/cases">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  My Cases
                </Button>
              </Link>
            </>
          )}

          {userRole === 'Doctor' && (
            <>
              <Link href="/doctor/dashboard">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  Dashboard
                </Button>
              </Link>
              <Link href="/doctor/cases">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  Review Cases
                </Button>
              </Link>
            </>
          )}

          {userRole === 'Pharmacy' && (
            <>
              <Link href="/pharmacy/dashboard">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  Dashboard
                </Button>
              </Link>
              <Link href="/pharmacy/prescriptions">
                <Button variant="ghost" className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                  Prescriptions
                </Button>
              </Link>
            </>
          )}
        </nav>

        <div className="mt-4 pt-4 border-t border-sidebar-border">
          <p className="text-xs mb-2 font-medium">Switch Role:</p>
          <div className="flex gap-2">
            <Button
              variant={userRole === 'CHW' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleRoleChange('CHW')}
              className={userRole === 'CHW' ? 'bg-accent text-accent-foreground' : ''}
            >
              Health Worker
            </Button>
            <Button
              variant={userRole === 'Doctor' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleRoleChange('Doctor')}
              className={userRole === 'Doctor' ? 'bg-accent text-accent-foreground' : ''}
            >
              Doctor
            </Button>
            <Button
              variant={userRole === 'Pharmacy' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleRoleChange('Pharmacy')}
              className={userRole === 'Pharmacy' ? 'bg-accent text-accent-foreground' : ''}
            >
              Pharmacy
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
