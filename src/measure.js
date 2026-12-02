const timeout = 60000;
export async function measureOnce(url){
    const start = performance.now();

    const response = await fetch(url, {
        headers: {
            'Cache-Control' : 'no-cache',
            'User-Agent': 'speedtest-cli/1.0'
        },
        signal: AbortSignal.timeout(timeout),
    });

    if (!response.ok) {
        throw new Error(`сервер: ${response.status} ${response.statusText}`);
    }

    let bytes = 0;
    for await (const chunk of response.body) {
        bytes += chunk.length;
    }

    const ms = performance.now() - start;
    return {bytes, ms};
}