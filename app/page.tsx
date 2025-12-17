// app/page.tsx
'use client'

import { useState } from 'react'
import { DashboardStats } from '../components/DashboardStats'
import { OfficeTable } from '../components/OfficeTable'
import { EnergyCalculator } from '../components/EnergyCalculator'
import { AddOfficeModal } from '../components/AddOfficeModal'
import { RentOfficeModal } from '../components/RentOfficeModal'

export interface Office {
  id: number
  number: string
  floor: number
  is_rented: boolean
  tenant_name?: string
  monthly_rent?: number
  contract_start?: string
  contract_end?: string
  tenant_email?: string
  tenant_phone?: string
  rent_paid?: boolean
  energy_paid?: boolean
}

export interface TenantData {
  tenant_name: string
  monthly_rent: number
  contract_start: string
  contract_end: string
  tenant_email: string
  tenant_phone: string
}

export interface EnergyConsumption {
  id: number
  office_id: number
  office_number: string
  month: number
  year: number
  consumption_kwh: number
  multiplier: number
  total_cost: number
}

// Updated initial sample data with payment status 
const initialOffices: Office[] = [
  {
    id: 1,
    number: '101',
    floor: 1,
    is_rented: true,
    tenant_name: 'Tech Solutions Inc',
    monthly_rent: 1200,
    contract_start: '2024-01-01',
    contract_end: '2024-12-31',
    tenant_email: 'contact@techsolutions.com',
    tenant_phone: '+1-555-0101',
    rent_paid: true,
    energy_paid: false
  },
  {
    id: 2,
    number: '102',
    floor: 1,
    is_rented: false,
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 3,
    number: '103',
    floor: 1,
    is_rented: true,
    tenant_name: 'Creative Agency',
    monthly_rent: 1500,
    contract_start: '2024-02-01',
    contract_end: '2025-01-31',
    tenant_email: 'hello@creative.com',
    tenant_phone: '+1-555-0102',
    rent_paid: true,
    energy_paid: true
  },
  {
    id: 4,
    number: '104',
    floor: 1,
    is_rented: false,
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 5,
    number: '105',
    floor: 1,
    is_rented: true,
    tenant_name: 'Marketing Pro',
    monthly_rent: 1100,
    contract_start: '2024-03-01',
    contract_end: '2024-12-31',
    tenant_email: 'info@marketingpro.com',
    tenant_phone: '+1-555-0103',
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 6,
    number: '201',
    floor: 2,
    is_rented: false,
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 7,
    number: '202',
    floor: 2,
    is_rented: true,
    tenant_name: 'Design Studio',
    monthly_rent: 1800,
    contract_start: '2024-01-15',
    contract_end: '2025-01-14',
    tenant_email: 'studio@design.com',
    tenant_phone: '+1-555-0201',
    rent_paid: true,
    energy_paid: true
  },
  {
    id: 8,
    number: '203',
    floor: 2,
    is_rented: false,
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 9,
    number: '301',
    floor: 3,
    is_rented: true,
    tenant_name: 'Law Firm LLC',
    monthly_rent: 2200,
    contract_start: '2024-02-01',
    contract_end: '2025-01-31',
    tenant_email: 'contact@lawfirm.com',
    tenant_phone: '+1-555-0301',
    rent_paid: false,
    energy_paid: false
  },
  {
    id: 10,
    number: '302',
    floor: 3,
    is_rented: false,
    rent_paid: false,
    energy_paid: false
  },
]

const initialEnergyData: EnergyConsumption[] = [
  { id: 1, office_id: 1, office_number: '101', month: 8, year: 2025, consumption_kwh: 89, multiplier: 1.05, total_cost: 93.45 },
  { id: 2, office_id: 3, office_number: '103', month: 8, year: 2025, consumption_kwh: 120, multiplier: 1.05, total_cost: 126 },
  { id: 3, office_id: 7, office_number: '202', month: 8, year: 2025, consumption_kwh: 95, multiplier: 1.05, total_cost: 99.75 },
  { id: 4, office_id: 9, office_number: '301', month: 8, year: 2025, consumption_kwh: 150, multiplier: 1.05, total_cost: 157.5 },
  { id: 5, office_id: 5, office_number: '105', month: 8, year: 2025, consumption_kwh: 75, multiplier: 1.05, total_cost: 78.75 },
]

export default function Dashboard() {
  const [offices, setOffices] = useState<Office[]>(initialOffices)
  const [energyData, setEnergyData] = useState<EnergyConsumption[]>(initialEnergyData)
  const [showAddOffice, setShowAddOffice] = useState(false)
  const [showRentOffice, setShowRentOffice] = useState(false)
  const [selectedOffice, setSelectedOffice] = useState<Office | null>(null)

  const addOffice = (officeData: Omit<Office, 'id'>) => {
    const newOffice: Office = {
      ...officeData,
      id: Math.max(...offices.map(o => o.id)) + 1,
      rent_paid: false,
      energy_paid: false
    }
    setOffices([...offices, newOffice])
  }

  const rentOffice = (officeId: number, tenantData: TenantData) => {
    setOffices(offices.map(office =>
      office.id === officeId
        ? { ...office, is_rented: true, ...tenantData, rent_paid: false, energy_paid: false }
        : office
    ))
  }

  const vacateOffice = (officeId: number) => {
    setOffices(offices.map(office =>
      office.id === officeId
        ? {
          ...office,
          is_rented: false,
          tenant_name: undefined,
          monthly_rent: undefined,
          contract_start: undefined,
          contract_end: undefined,
          tenant_email: undefined,
          tenant_phone: undefined,
          rent_paid: false,
          energy_paid: false
        }
        : office
    ))
  }

  const updatePaymentStatus = (officeId: number, paymentType: 'rent' | 'energy', paid: boolean) => {
    setOffices(offices.map(office =>
      office.id === officeId
        ? { ...office, [paymentType === 'rent' ? 'rent_paid' : 'energy_paid']: paid }
        : office
    ))
  }

  const addEnergyConsumption = (data: Omit<EnergyConsumption, 'id' | 'total_cost'>) => {
    const newEntry: EnergyConsumption = {
      ...data,
      id: Math.max(...energyData.map(e => e.id), 0) + 1,
      total_cost: data.consumption_kwh * data.multiplier
    }
    setEnergyData([...energyData, newEntry])
  }

  const handleRentOffice = (office: Office) => {
    setSelectedOffice(office)
    setShowRentOffice(true)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Office Rental Dashboard</h1>
        <button
          onClick={() => setShowAddOffice(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Office
        </button>
      </div>

      <DashboardStats offices={offices} energyData={energyData} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OfficeTable
            offices={offices}
            energyData={energyData}
            onVacate={vacateOffice}
            onRent={handleRentOffice}
            onUpdatePayment={updatePaymentStatus}
          />
        </div>
        <div>
          <EnergyCalculator
            offices={offices}
            energyData={energyData}
            onAddConsumption={addEnergyConsumption}
          />
        </div>
      </div>

      {showAddOffice && (
        <AddOfficeModal
          onClose={() => setShowAddOffice(false)}
          onAdd={addOffice}
        />
      )}

      {showRentOffice && selectedOffice && (
        <RentOfficeModal
          office={selectedOffice}
          onClose={() => {
            setShowRentOffice(false)
            setSelectedOffice(null)
          }}
          onRent={rentOffice}
        />
      )}
    </div>
  )
}