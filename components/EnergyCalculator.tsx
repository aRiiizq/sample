// components/EnergyCalculator.tsx
'use client'

import { useState } from 'react'
import { Office, EnergyConsumption } from '@/app/page'
import { Zap, Calculator, Plus } from "lucide-react"

interface Props {
    offices: Office[]
    energyData: EnergyConsumption[]
    onAddConsumption: (data: Omit<EnergyConsumption, 'id' | 'total_cost'>) => void
}

export function EnergyCalculator({ offices, energyData, onAddConsumption }: Props) {
    const [selectedOfficeId, setSelectedOfficeId] = useState<number | ''>('')
    const [consumption, setConsumption] = useState('')
    const [multiplier, setMultiplier] = useState('1.05')
    const [month, setMonth] = useState(new Date().getMonth() + 1)
    const [year, setYear] = useState(new Date().getFullYear())

    const rentedOffices = offices.filter(o => o.is_rented)
    const calculatedCost = consumption && multiplier ?
        (parseFloat(consumption) * parseFloat(multiplier)).toFixed(2) : '0.00'

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedOfficeId || !consumption || !multiplier) return

        const office = offices.find(o => o.id === selectedOfficeId)
        if (!office) return

        onAddConsumption({
            office_id: Number(selectedOfficeId),
            office_number: office.number,
            month,
            year,
            consumption_kwh: parseFloat(consumption),
            multiplier: parseFloat(multiplier)
        })

        setConsumption('')
        setSelectedOfficeId('')
    }

    const currentMonthData = energyData.filter(e => e.month === month && e.year === year)

    return (
        <div className="space-y-6">
            {/* Energy Calculator */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Energy Cost Calculator
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Office
                        </label>
                        <select
                            value={selectedOfficeId}
                            onChange={(e) => setSelectedOfficeId(e.target.value ? Number(e.target.value) : '')}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            <option value="">Select an office</option>
                            {rentedOffices.map(office => (
                                <option key={office.id} value={office.id}>
                                    {office.number} - {office.tenant_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Month
                            </label>
                            <select
                                value={month}
                                onChange={(e) => setMonth(Number(e.target.value))}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                        {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Year
                            </label>
                            <input
                                type="number"
                                value={year}
                                onChange={(e) => setYear(Number(e.target.value))}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                min="2020"
                                max="2030"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Consumption (kWh)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={consumption}
                            onChange={(e) => setConsumption(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., 89"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Multiplier
                        </label>
                        <input
                            type="number"
                            step="0.001"
                            value={multiplier}
                            onChange={(e) => setMultiplier(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., 1.05"
                            required
                        />
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-sm text-blue-600 mb-1">Calculated Cost:</div>
                        <div className="text-2xl font-bold text-blue-900">${calculatedCost}</div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                        <Plus className="h-4 w-4" />
                        Add Energy Record
                    </button>
                </form>
            </div>

            {/* Current Month Energy Data */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Energy Consumption - {new Date(0, month - 1).toLocaleString('default', { month: 'long' })} {year}
                </h3>

                {currentMonthData.length > 0 ? (
                    <div className="space-y-3">
                        {currentMonthData.map(record => (
                            <div key={record.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div className="font-medium">Office {record.office_number}</div>
                                    <div className="text-sm text-gray-600">
                                        {record.consumption_kwh} kWh × {record.multiplier}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-green-600">${record.total_cost.toFixed(2)}</div>
                                </div>
                            </div>
                        ))}
                        <div className="border-t pt-3 mt-3">
                            <div className="flex justify-between items-center font-bold">
                                <span>Total Energy Cost:</span>
                                <span className="text-green-600">
                                    ${currentMonthData.reduce((sum, r) => sum + r.total_cost, 0).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-4">
                        No energy consumption data for this month
                    </p>
                )}
            </div>
        </div>
    )
}