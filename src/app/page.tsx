import { getFolders } from '@/actions/folder'
import { FOLDER_STATUS } from '@/lib/constants'
import { CreateFolderDialog } from '@/components/CreateFolderDialog'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search, Folder as FolderIcon } from 'lucide-react'
import Link from 'next/link'

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-gray-500'
  if (status === FOLDER_STATUS.FILED) color = 'bg-green-500'
  if (status === FOLDER_STATUS.CHECKED_OUT) color = 'bg-amber-500'
  if (status === FOLDER_STATUS.IN_TRANSIT) color = 'bg-blue-500'
  if (status === FOLDER_STATUS.MISSING) color = 'bg-red-500'

  return <Badge className={`${color} text-white hover:${color}`}>{status.replace('_', ' ')}</Badge>
}

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const resolvedParams = await searchParams;
  const query = resolvedParams?.q || ''
  const { folders } = await getFolders(query)

  return (
    <main className="container mx-auto p-4 md:p-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Folder Tracking System</h1>
          <p className="text-muted-foreground mt-1">Manage and track physical files and locations.</p>
        </div>
        <CreateFolderDialog />
      </div>

      <Card className="mb-6 bg-card text-card-foreground">
        <CardContent className="p-4">
          <form className="relative flex items-center">
            <Search className="absolute left-3 h-5 w-5 text-muted-foreground" />
            <Input
              name="q"
              type="text"
              placeholder="Search by File Code, Subject, or Title..."
              defaultValue={query}
              className="pl-10 h-12 text-base"
            />
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {folders?.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border rounded-lg border-dashed">
            <FolderIcon className="mx-auto h-12 w-12 opacity-20 mb-4" />
            <p>No folders found matching your search.</p>
          </div>
        )}

        {folders?.map((folder: any) => (
          <Link href={`/${folder.id}`} key={folder.id}>
            <Card className="hover:border-primary transition-colors cursor-pointer h-full">
              <CardContent className="p-5 flex flex-col h-full">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                    {folder.fileCode}
                  </span>
                  <StatusBadge status={folder.status} />
                </div>
                <h3 className="font-semibold text-lg line-clamp-2 mt-2">{folder.title}</h3>
                <span className="text-sm text-muted-foreground mt-1 mb-4 flex-grow">{folder.subject}</span>
                <div className="text-sm pt-4 border-t flex justify-between items-center text-muted-foreground">
                  <span className="truncate pr-2">📍 {folder.currentLocation}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  )
}
