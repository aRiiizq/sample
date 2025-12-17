// components/AddOfficeModal.tsx
'use client'

import { useState } from 'react'
import { Office } from '@/app/page'
import { X } from 'lucide-react'

interface Props {
    onClose: () => void
    onAdd: (office: Omit<Office, 'id'>) => void
}

export function AddOfficeModal({ onClose, onAdd }: Props) {
    const [number, setNumber] = useState('')
    const [floor, setFloor] = useState<number | ''>('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!number || !floor) return

        onAdd({
            number,
            floor: Number(floor),
            is_rented: false
        })
        onClose()
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Add New Office</h3>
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
                            Office Number
                        </label>
                        <input
                            type="text"
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., 101, 201, 301"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Floor
                        </label>
                        <input
                            type="number"
                            value={floor}
                            onChange={(e) => setFloor(e.target.value ? Number(e.target.value) : '')}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., 1, 2, 3"
                            min="1"
                            required
                        />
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
                            Add Office
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}