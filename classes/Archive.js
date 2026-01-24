// Archive.js - Archive data management class
export class ArchiveItem {
    constructor(id, name, type, itemType, deletedBy, deletedDate, size = null) {
        this.id = id;
        this.name = name;
        this.type = type; // 'file' or 'notification'
        this.itemType = itemType; // e.g., 'PDF Document', 'System Alert'
        this.deletedBy = deletedBy;
        this.deletedDate = deletedDate;
        this.size = size; // only for files
    }
}

export async function fetchDeletedItems() {
    try {
        const response = await fetch('api/get_deleted_items.php');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        if (data.success) {
            return data.items.map(item => 
                new ArchiveItem(
                    item.id,
                    item.name,
                    item.type,
                    item.itemType,
                    item.deletedBy,
                    item.deletedDate,
                    item.size || null
                )
            );
        } else {
            console.error('Error fetching deleted items:', data.message);
            return [];
        }
    } catch (error) {
        console.error('Error fetching deleted items:', error);
        return [];
    }
}

export async function restoreDeletedItem(itemId) {
    try {
        const response = await fetch('api/restore_item.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: itemId })
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error restoring item:', error);
        return { success: false, message: 'Error restoring item' };
    }
}
