import { measureOnce } from './src/measure.js';
import { summarize, formatMb } from './src/stats.js';
const REQUESTS = 10;

function parseUrl(input) {
    if (!input) {
        console.error('Укажи адрес. Пример: node index.js https://example.com/image.jpg');
        process.exit(1);
    }
    let url;
    try {
        url = new URL(input);
    } catch {
        console.error(`Некорректный адрес: ${input}`);
        process.exit(1);
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        console.error('Поддерживаются только адреса http:// и https://');
        process.exit(1);
    }
    return url;
}

async function main() {
    const url = parseUrl(process.argv[2]);
    console.log(`Адрес: ${url}`);
    console.log(`Делаю ${REQUESTS} запросов подряд...\n`);

    const results = [];
    for (let i = 1; i <= REQUESTS; i++) {
        try {
            const result = await measureOnce(url);
            results.push(result);
            console.log(`#${i}: ${formatMb(result.bytes)} за ${result.ms.toFixed(0)} мс`);
        } catch (error) {
            console.error(`#${i}: ошибка (${error.message})`);
        }
    }

    if (results.length === 0) {
        console.error('\nНи один запрос не прошёл, посчитать скорость нельзя.');
        process.exit(1);
    }

    const s = summarize(results);
    console.log('\n--- Итог ---');
    console.log(`Успешных запросов:     ${s.count} из ${REQUESTS}`);
    console.log(`Среднее время запроса: ${s.averageMs.toFixed(0)} мс`);
    console.log(`Скачано всего:         ${formatMb(s.bytes)}`);
    console.log(`Скорость скачивания:   ${s.mbitSpeed.toFixed(2)} Мбит/с (${s.mbSpeed.toFixed(2)} МБ/с)`);
}

main();