'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { moveFolder } from '@/actions/folder'
import { FOLDER_STATUS } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { ArrowRightLeft } from 'lucide-react'

export function MoveFolderDialog({ folderId, currentLocation, currentStatus }: { folderId: string, currentLocation: string, currentStatus: string }) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.currentTarget)
        const newLocation = formData.get('newLocation') as string
        const status = formData.get('status') as string
        const handlerName = formData.get('handlerName') as string
        const actionType = formData.get('actionType') as string

        const result = await moveFolder(folderId, newLocation, status, handlerName, actionType)

        setLoading(false)

        if (result.success) {
            setOpen(false)
            router.refresh()
        } else {
            setError(result.error || 'Failed to move folder')
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="secondary" className="w-full md:w-auto">
                    <ArrowRightLeft className="mr-2 h-4 w-4" /> Move / Update Status
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Update Location & Status</DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="actionType">Action Required</Label>
                        <Select name="actionType" required defaultValue="MOVE">
                            <SelectTrigger>
                                <SelectValue placeholder="Select action type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="MOVE">Relocate (Move)</SelectItem>
                                <SelectItem value="CHECK_OUT">Check Out</SelectItem>
                                <SelectItem value="CHECK_IN">Check In (Return)</SelectItem>
                                <SelectItem value="AUDIT">Audit / Verify</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="status">New Status</Label>
                        <Select name="status" required defaultValue={currentStatus}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={FOLDER_STATUS.FILED}>Filed</SelectItem>
                                <SelectItem value={FOLDER_STATUS.CHECKED_OUT}>Checked Out</SelectItem>
                                <SelectItem value={FOLDER_STATUS.IN_TRANSIT}>In Transit</SelectItem>
                                <SelectItem value={FOLDER_STATUS.MISSING}>Missing</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="newLocation">New Location</Label>
                        <Input id="newLocation" name="newLocation" required defaultValue={currentLocation} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="handlerName">Handler Name (Your Name)</Label>
                        <Input id="handlerName" name="handlerName" required placeholder="John Doe" />
                    </div>
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Processing...' : 'Confirm Transaction'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}
