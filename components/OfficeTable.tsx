// components/OfficeTable.tsx 
'use client'

import { useState } from 'react'
import { Office, EnergyConsumption } from '../app/page'
import { Search, Building2, Eye, UserMinus, UserPlus, DollarSign, Zap } from "lucide-react"

interface Props {
    offices: Office[]
    energyData: EnergyConsumption[]
    onVacate: (officeId: number) => void
    onRent: (office: Office) => void
    onUpdatePayment: (officeId: number, paymentType: 'rent' | 'energy', paid: boolean) => void
}

export function OfficeTable({ offices, energyData, onVacate, onRent, onUpdatePayment }: Props) {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<'all' | 'rented' | 'vacant'>('all')
    const [selectedOffice, setSelectedOffice] = useState<Office | null>(null)

    const currentMonth = new Date().getMonth() + 1
    const currentYear = new Date().getFullYear()

    const getOfficeEnergyData = (officeId: number) => {
        return energyData.find(e =>
            e.office_id === officeId &&
            e.month === currentMonth &&
            e.year === currentYear
        )
    }

    const filteredOffices = offices.filter(office => {
        const matchesSearch = office.number.toLowerCase().includes(search.toLowerCase()) ||
            (office.tenant_name?.toLowerCase().includes(search.toLowerCase()) ?? false)

        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'rented' && office.is_rented) ||
            (statusFilter === 'vacant' && !office.is_rented)

        return matchesSearch && matchesStatus
    })

    const groupedOffices = filteredOffices.reduce((acc, office) => {
        if (!acc[office.floor]) acc[office.floor] = []
        acc[office.floor].push(office)
        return acc
    }, {} as Record<number, Office[]>)

    return (
        <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        Office Management
                    </h2>
                </div>

                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by office number or tenant name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div className="flex gap-2">
                        {(['all', 'rented', 'vacant'] as const).map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-2 rounded-lg capitalize ${statusFilter === status
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left p-4 font-medium text-gray-900">Office</th>
                            <th className="text-left p-4 font-medium text-gray-900">Floor</th>
                            <th className="text-left p-4 font-medium text-gray-900">Status</th>
                            <th className="text-left p-4 font-medium text-gray-900">Tenant</th>
                            <th className="text-left p-4 font-medium text-gray-900">Monthly Rent</th>
                            <th className="text-left p-4 font-medium text-gray-900">Energy Cost</th>
                            <th className="text-left p-4 font-medium text-gray-900">Rent Paid</th>
                            <th className="text-left p-4 font-medium text-gray-900">Energy Paid</th>
                            <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(groupedOffices).sort((a, b) => Number(a) - Number(b)).map(floor => (
                            groupedOffices[Number(floor)].sort((a, b) => a.number.localeCompare(b.number)).map((office) => {
                                const energyData = getOfficeEnergyData(office.id)

                                return (
                                    <tr key={office.id} className="border-b hover:bg-gray-50">
                                        <td className="p-4 font-medium">{office.number}</td>
                                        <td className="p-4">{office.floor}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${office.is_rented
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {office.is_rented ? 'Rented' : 'Vacant'}
                                            </span>
                                        </td>
                                        <td className="p-4">{office.tenant_name || '-'}</td>
                                        <td className="p-4">
                                            {office.monthly_rent ? `$${office.monthly_rent.toLocaleString()}` : '-'}
                                        </td>
                                        <td className="p-4">
                                            {energyData ? (
                                                <div className="text-sm">
                                                    <div className="font-medium">${energyData.total_cost.toFixed(2)}</div>
                                                    <div className="text-gray-500">{energyData.consumption_kwh} kWh</div>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">No data</span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            {office.is_rented ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={office.rent_paid || false}
                                                        onChange={(e) => onUpdatePayment(office.id, 'rent', e.target.checked)}
                                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                                                    />
                                                    <DollarSign className={`h-4 w-4 ${office.rent_paid ? 'text-green-600' : 'text-gray-400'}`} />
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            {office.is_rented && energyData ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={office.energy_paid || false}
                                                        onChange={(e) => onUpdatePayment(office.id, 'energy', e.target.checked)}
                                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                                                    />
                                                    <Zap className={`h-4 w-4 ${office.energy_paid ? 'text-green-600' : 'text-gray-400'}`} />
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setSelectedOffice(office)}
                                                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                                                    title="View Details"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                {office.is_rented ? (
                                                    <button
                                                        onClick={() => onVacate(office.id)}
                                                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded"
                                                        title="Vacate Office"
                                                    >
                                                        <UserMinus className="h-4 w-4" />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => onRent(office)}
                                                        className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded"
                                                        title="Rent Office"
                                                    >
                                                        <UserPlus className="h-4 w-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Office Details Modal */}
            {selectedOffice && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                        <h3 className="text-lg font-semibold mb-4">Office {selectedOffice.number} Details</h3>
                        <div className="space-y-3">
                            <div>
                                <span className="font-medium">Floor:</span> {selectedOffice.floor}
                            </div>
                            <div>
                                <span className="font-medium">Status:</span>
                                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${selectedOffice.is_rented ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {selectedOffice.is_rented ? 'Rented' : 'Vacant'}
                                </span>
                            </div>
                            {selectedOffice.is_rented && (
                                <>
                                    <div>
                                        <span className="font-medium">Tenant:</span> {selectedOffice.tenant_name}
                                    </div>
                                    <div>
                                        <span className="font-medium">Email:</span> {selectedOffice.tenant_email}
                                    </div>
                                    <div>
                                        <span className="font-medium">Phone:</span> {selectedOffice.tenant_phone}
                                    </div>
                                    <div>
                                        <span className="font-medium">Monthly Rent:</span> ${selectedOffice.monthly_rent?.toLocaleString()}
                                    </div>
                                    <div>
                                        <span className="font-medium">Contract:</span>
                                        <div className="text-sm text-gray-600">
                                            {selectedOffice.contract_start} to {selectedOffice.contract_end}
                                        </div>
                                    </div>
                                    <div className="border-t pt-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium">Rent Payment:</span>
                                            <span className={`px-2 py-1 rounded-full text-xs ${selectedOffice.rent_paid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {selectedOffice.rent_paid ? 'Paid' : 'Unpaid'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium">Energy Payment:</span>
                                            <span className={`px-2 py-1 rounded-full text-xs ${selectedOffice.energy_paid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {selectedOffice.energy_paid ? 'Paid' : 'Unpaid'}
                                            </span>
                                        </div>
                                    </div>
                                    {(() => {
                                        const energyData = getOfficeEnergyData(selectedOffice.id)
                                        return energyData ? (
                                            <div className="border-t pt-3">
                                                <span className="font-medium">Current Month Energy:</span>
                                                <div className="text-sm text-gray-600">
                                                    <div>{energyData.consumption_kwh} kWh × {energyData.multiplier} = ${energyData.total_cost.toFixed(2)}</div>
                                                </div>
                                            </div>
                                        ) : null
                                    })()}
                                </>
                            )}
                        </div>
                        <button
                            onClick={() => setSelectedOffice(null)}
                            className="mt-4 w-full bg-gray-100 text-gray-800 py-2 rounded-lg hover:bg-gray-200"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}