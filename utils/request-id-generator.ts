/**
 * Generates a request ID in the format: apiId+datetime(14)+random(4)
 * This mirrors the format used in Spring Boot for consistency
 *
 * @param {string} apiId - The API ID to prepend
 * @returns {string} - The generated request ID
 */
export function generateRequestId(apiId: string): string {
    if (!apiId) {
        apiId = 'DEFAULT';
    }

    // Format current datetime as 14 digits (yyyyMMddHHmmss)
    const now = new Date();
    const dateTimePart = formatDateTime(now);

    // Generate 4 random digits
    const randomPart = Math.floor(1000 + Math.random() * 9000).toString();

    return `${apiId}${dateTimePart}${randomPart}`;
}

/**
 * Format date as yyyyMMddHHmmss (14 digits)
 */
function formatDateTime(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}${month}${day}${hours}${minutes}${seconds}`;
}
