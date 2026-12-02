export function summarize(results){
    const count = results.length;
    const bytes = results.reduce((sum, result) => sum + result.bytes, 0);
    const ms = results.reduce((sum, result) => sum + result.ms, 0);
    const averageMs =  ms / count;
    const seconds = ms / 1000;

    const mbitSpeed = (bytes * 8) / seconds / 1000000;
    const mbSpeed = bytes / seconds / 1000000;

    return {count, bytes, ms, averageMs, seconds, mbitSpeed, mbSpeed};
}

export function formatMb(bytes){
    return `${(bytes / 1000000).toFixed(2)} MB`;
}