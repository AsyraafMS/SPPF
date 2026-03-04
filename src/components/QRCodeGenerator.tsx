'use client'

import { QRCodeSVG } from 'qrcode.react'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { QrCode, Printer } from 'lucide-react'
import { useEffect, useState } from 'react'

export function QRCodeGenerator({ fileCode, id }: { fileCode: string, id: string }) {
    const [url, setUrl] = useState('')

    useEffect(() => {
        setUrl(`${window.location.origin}/${id}`)
    }, [id])

    if (!url) return null

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" title="View QR Code">
                    <QrCode className="h-5 w-5" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md flex flex-col items-center justify-center p-8">
                <DialogHeader>
                    <DialogTitle className="text-center mb-4">Scan to Track Location</DialogTitle>
                </DialogHeader>
                <div className="bg-white p-6 rounded-xl border flex flex-col items-center">
                    <QRCodeSVG value={url} size={200} level="H" includeMargin />
                    <p className="mt-4 font-mono font-bold text-center text-lg tracking-wider text-black">{fileCode}</p>
                </div>
                <Button
                    variant="secondary"
                    className="mt-6 w-full max-w-[200px]"
                    onClick={() => window.print()}
                >
                    <Printer className="mr-2 h-4 w-4" /> Print Label
                </Button>
            </DialogContent>
        </Dialog>
    )
}
