'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createFolder } from '@/actions/folder'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Plus } from 'lucide-react'

export function CreateFolderDialog() {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.currentTarget)
        const result = await createFolder({
            fileCode: formData.get('fileCode') as string,
            subject: formData.get('subject') as string,
            title: formData.get('title') as string,
            currentLocation: formData.get('currentLocation') as string,
        })

        setLoading(false)

        if (result.success) {
            setOpen(false)
            router.refresh()
        } else {
            setError(result.error || 'Failed to create')
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Folder
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Folder</DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="fileCode">File Code</Label>
                        <Input id="fileCode" name="fileCode" required placeholder="e.g. SMKBN/2026/001" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" required placeholder="HR, Finance, etc." />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" name="title" required placeholder="Employee Records 2026" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="currentLocation">Location</Label>
                        <Input id="currentLocation" name="currentLocation" required placeholder="Shelf A2" />
                    </div>
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Folder'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}
