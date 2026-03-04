export const FOLDER_STATUS = {
    FILED: 'FILED',
    CHECKED_OUT: 'CHECKED_OUT',
    IN_TRANSIT: 'IN_TRANSIT',
    MISSING: 'MISSING',
} as const

export type FolderStatus = typeof FOLDER_STATUS[keyof typeof FOLDER_STATUS]
