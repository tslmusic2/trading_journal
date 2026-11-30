


export function isValidJsonObject(data:unknown): data is Record<string, unknown> {

    return (
        typeof data === 'object' ||
        data !== null ||
        !Array.isArray(data)
    )
}