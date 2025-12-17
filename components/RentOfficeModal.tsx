// components/RentOfficeModal.tsx
'use client'

import { useState } from 'react'
import { Office, TenantData } from '@/app/page'
import { X } from 'lucide-react'

interface Props {
    office: Office
    onClose: () => void
    onRent: (officeId: number, tenantData: TenantData) => void
}

export function RentOfficeModal({ office, onClose, onRent }: Props) {
    const [tenantName, setTenantName] = useState('')
    const [tenantEmail, setTenantEmail] = useState('')
    const [tenantPhone, setTenantPhone] = useState('')
    const [monthlyRent, setMonthlyRent] = useState<number | ''>('')
    const [contractStart, setContractStart] = useState('')
    const [contractEnd, setContractEnd] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!tenantName || !monthlyRent || !contractStart) return

        onRent(office.id, {
            tenant_name: tenantName,
            tenant_email: tenantEmail,
            tenant_phone: tenantPhone,
            monthly_rent: Number(monthlyRent),
            contract_start: contractStart,
            contract_end: contractEnd
        })
        onClose()
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Rent Office {office.number}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tenant Name *
                        </label>
                        <input
                            type="text"
                            value={tenantName}
                            onChange={(e) => setTenantName(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Company or person name"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={tenantEmail}
                            onChange={(e) => setTenantEmail(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="contact@company.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                        </label>
                        <input
                            type="tel"
                            value={tenantPhone}
                            onChange={(e) => setTenantPhone(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="+1-555-0123"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Monthly Rent ($) *
                        </label>
                        <input
                            type="number"
                            value={monthlyRent}
                            onChange={(e) => setMonthlyRent(e.target.value ? Number(e.target.value) : '')}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="1200"
                            min="0"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Contract Start *
                            </label>
                            <input
                                type="date"
                                value={contractStart}
                                onChange={(e) => setContractStart(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Contract End
                            </label>
                            <input
                                type="date"
                                value={contractEnd}
                                onChange={(e) => setContractEnd(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-gray-100 text-gray-800 py-2 rounded-lg hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                        >
                            Rent Office
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}