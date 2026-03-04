'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { FOLDER_STATUS } from '@/lib/constants'

export type FolderStatus = typeof FOLDER_STATUS[keyof typeof FOLDER_STATUS]

export async function getFolders(query?: string) {
    try {
        const whereClause = query && typeof query === 'string' ? {
            OR: [
                { fileCode: { contains: query } },
                { subject: { contains: query } },
                { title: { contains: query } },
            ],
        } : {};

        const folders = await prisma.folder.findMany({
            where: whereClause,
            orderBy: { updatedAt: 'desc' },
        })
        return { folders, error: null }
    } catch (error) {
        console.error('Failed to fetch folders:', error)
        return { folders: [], error: 'Failed to fetch folders' }
    }
}

export async function getFolderById(id: string) {
    try {
        if (!id) {
            return { folder: null, error: 'Invalid ID' }
        }
        const folder = await prisma.folder.findUnique({
            where: { id },
            include: {
                movementLogs: {
                    orderBy: { timestamp: 'desc' },
                },
            },
        })
        return { folder, error: null }
    } catch (error) {
        console.error('Failed to fetch folder:', error)
        return { folder: null, error: 'Failed to fetch folder' }
    }
}

export async function createFolder(data: { fileCode: string; subject: string; title: string; currentLocation: string }) {
    try {
        const folder = await prisma.folder.create({
            data: {
                ...data,
                status: FOLDER_STATUS.FILED,
            },
        })
        revalidatePath('/')
        return { success: true, folder }
    } catch (error) {
        console.error('Failed to create folder:', error)
        return { success: false, error: 'Failed to create folder' }
    }
}

export async function moveFolder(
    folderId: string,
    newLocation: string,
    status: string,
    handlerName: string,
    actionType: string
) {
    try {
        const folder = await prisma.folder.findUnique({ where: { id: folderId } })
        if (!folder) throw new Error('Folder not found')

        const result = await prisma.$transaction(async (tx: any) => {
            // 1. Update the folder
            const updatedFolder = await tx.folder.update({
                where: { id: folderId },
                data: {
                    currentLocation: newLocation,
                    status: status,
                },
            })

            // 2. Create the movement log
            const log = await tx.movementLog.create({
                data: {
                    folderId,
                    previousLocation: folder.currentLocation,
                    newLocation,
                    handlerName,
                    actionType,
                },
            })

            return { updatedFolder, log }
        })

        revalidatePath(`/${folderId}`)
        revalidatePath('/')
        return { success: true, data: result }
    } catch (error) {
        console.error('Transaction failed:', error)
        return { success: false, error: error instanceof Error ? error.message : 'Failed to move folder' }
    }
}
