// components/DashboardStats.tsx
'use client'

import { Office, EnergyConsumption } from '../app/page'
import { Building, Users, DollarSign, Zap, TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

interface Props {
    offices: Office[]
    energyData: EnergyConsumption[]
}

export function DashboardStats({ offices, energyData }: Props) {
    const totalOffices = offices.length
    const rentedOffices = offices.filter(o => o.is_rented).length
    const vacantOffices = totalOffices - rentedOffices
    const occupancyRate = totalOffices > 0 ? (rentedOffices / totalOffices * 100) : 0

    const totalMonthlyRevenue = offices
        .filter(o => o.is_rented && o.monthly_rent)
        .reduce((sum, o) => sum + (o.monthly_rent || 0), 0)

    const currentMonth = new Date().getMonth() + 1
    const currentYear = new Date().getFullYear()

    const currentMonthEnergyCost = energyData
        .filter(e => e.month === currentMonth && e.year === currentYear)
        .reduce((sum, e) => sum + e.total_cost, 0)

    // Payment statistics 
    const rentedOfficesWithRent = offices.filter(o => o.is_rented && o.monthly_rent)
    const paidRentOffices = rentedOfficesWithRent.filter(o => o.rent_paid).length
    const unpaidRentOffices = rentedOfficesWithRent.length - paidRentOffices

    const officesWithEnergy = offices.filter(o => {
        const hasEnergyData = energyData.some(e =>
            e.office_id === o.id &&
            e.month === currentMonth &&
            e.year === currentYear
        )
        return o.is_rented && hasEnergyData
    })
    const paidEnergyOffices = officesWithEnergy.filter(o => o.energy_paid).length
    const unpaidEnergyOffices = officesWithEnergy.length - paidEnergyOffices

    // Mock previous month data for comparison
    const previousMonthRented = Math.max(0, rentedOffices - Math.floor(Math.random() * 3))
    const occupancyChange = rentedOffices - previousMonthRented

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Total Offices</p>
                        <p className="text-2xl font-bold text-gray-900">{totalOffices}</p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                        <Building className="h-6 w-6 text-blue-600" />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Occupancy Rate</p>
                        <p className="text-2xl font-bold text-gray-900">{occupancyRate.toFixed(1)}%</p>
                        <div className="flex items-center mt-1">
                            {occupancyChange >= 0 ? (
                                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={`text-sm ${occupancyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {occupancyChange >= 0 ? '+' : ''}{occupancyChange} from last month
                            </span>
                        </div>
                    </div>
                    <div className="p-3 bg-green-100 rounded-full">
                        <Users className="h-6 w-6 text-green-600" />
                    </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                    {rentedOffices} rented • {vacantOffices} vacant
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">${totalMonthlyRevenue.toLocaleString()}</p>
                        <div className="mt-1 text-sm">
                            <span className="text-green-600">{paidRentOffices} paid</span>
                            <span className="text-gray-400"> • </span>
                            <span className="text-red-600">{unpaidRentOffices} unpaid</span>
                        </div>
                    </div>
                    <div className="p-3 bg-yellow-100 rounded-full">
                        <DollarSign className="h-6 w-6 text-yellow-600" />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Energy Costs</p>
                        <p className="text-2xl font-bold text-gray-900">${currentMonthEnergyCost.toFixed(2)}</p>
                        <div className="mt-1 text-sm">
                            <span className="text-green-600">{paidEnergyOffices} paid</span>
                            <span className="text-gray-400"> • </span>
                            <span className="text-red-600">{unpaidEnergyOffices} unpaid</span>
                        </div>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-full">
                        <Zap className="h-6 w-6 text-purple-600" />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">Pending Payments</p>
                        <p className="text-2xl font-bold text-red-600">{unpaidRentOffices + unpaidEnergyOffices}</p>
                        <div className="mt-1 text-sm text-gray-500">
                            {unpaidRentOffices} rent • {unpaidEnergyOffices} energy
                        </div>
                    </div>
                    <div className="p-3 bg-red-100 rounded-full">
                        <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                </div>
            </div>
        </div>
    )
}

