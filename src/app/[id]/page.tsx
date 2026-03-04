export const dynamic = 'force-dynamic'

import { getFolderById } from '@/actions/folder'
import { FOLDER_STATUS } from '@/lib/constants'
import { MoveFolderDialog } from '@/components/MoveFolderDialog'
import { QRCodeGenerator } from '@/components/QRCodeGenerator'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'
import { ArrowLeft, MapPin, User, Clock, FileText } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

function StatusBadge({ status }: { status: string }) {
    let color = 'bg-gray-500'
    if (status === FOLDER_STATUS.FILED) color = 'bg-green-500'
    if (status === FOLDER_STATUS.CHECKED_OUT) color = 'bg-amber-500'
    if (status === FOLDER_STATUS.IN_TRANSIT) color = 'bg-blue-500'
    if (status === FOLDER_STATUS.MISSING) color = 'bg-red-500'

    return <Badge className={`${color} text-white hover:${color}`}>{status.replace('_', ' ')}</Badge>
}

export default async function FolderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const { folder } = await getFolderById(resolvedParams.id)

    if (!folder) {
        notFound()
    }

    return (
        <main className="container mx-auto p-4 md:p-8 max-w-4xl">
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Directory
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono bg-secondary px-2 py-1 rounded text-sm text-secondary-foreground font-medium border">
                            {folder.fileCode}
                        </span>
                        <StatusBadge status={folder.status} />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">{folder.title}</h1>
                    <p className="text-muted-foreground mt-1 text-lg">{folder.subject}</p>
                </div>

                <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
                    <QRCodeGenerator fileCode={folder.fileCode} id={folder.id} />
                    <MoveFolderDialog
                        folderId={folder.id}
                        currentLocation={folder.currentLocation}
                        currentStatus={folder.status}
                    />
                </div>
            </div>

            <Card className="mb-8 border-primary/20 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                    <CardTitle className="text-lg flex items-center">
                        <MapPin className="mr-2 h-5 w-5 text-primary" /> Current Location
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 flex justify-between items-center">
                    <span className="text-2xl font-semibold">{folder.currentLocation}</span>
                    <span className="text-sm text-muted-foreground">
                        Updated {format(new Date(folder.updatedAt), 'MMM d, yyyy h:mm a')}
                    </span>
                </CardContent>
            </Card>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight">Movement History</h2>

                {folder.movementLogs.length === 0 ? (
                    <div className="text-center py-10 border rounded-lg border-dashed text-muted-foreground flex flex-col items-center">
                        <Clock className="h-10 w-10 opacity-20 mb-3" />
                        <p>No movement history recorded yet.</p>
                    </div>
                ) : (
                    <div className="relative border-l-2 border-muted ml-3 pl-6 pb-4 space-y-8">
                        {folder.movementLogs.map((log: any, index: number) => (
                            <div key={log.id} className="relative">
                                <span className="absolute -left-[35px] flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-primary">
                                    <FileText className="h-4 w-4 text-primary" />
                                </span>
                                <Card className="shadow-sm border-muted">
                                    <CardContent className="p-4 sm:p-5">
                                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
                                            <span className="font-semibold text-lg">{log.actionType.replace('_', ' ')}</span>
                                            <span className="text-sm text-muted-foreground flex items-center mt-1 sm:mt-0">
                                                <Clock className="mr-1 h-3 w-3" />
                                                {format(new Date(log.timestamp), 'MMM d, yyyy h:mm a')}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                            <div className="bg-secondary/40 p-3 rounded-md border">
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Moved To</p>
                                                <p className="font-medium flex items-center"><MapPin className="h-4 w-4 mr-1 text-primary" /> {log.newLocation}</p>
                                            </div>

                                            {log.previousLocation && (
                                                <div className="bg-secondary/20 p-3 rounded-md border border-dashed">
                                                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Previous Location</p>
                                                    <p className="text-sm">{log.previousLocation}</p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-4 pt-3 border-t text-sm text-muted-foreground flex items-center">
                                            <User className="mr-2 h-4 w-4" />
                                            Handled by: <span className="font-medium text-foreground ml-1">{log.handlerName}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
