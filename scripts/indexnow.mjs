import fs from 'fs';
import path from 'path';

const BASE_URL = "https://n8nera.tech";
const KEY = "57bb1313529c4e5da78f4fa65bde773a";
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;

async function submitToIndexNow() {
    try {
        const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
        if (!fs.existsSync(sitemapPath)) {
            console.error("Sitemap not found!");
            return;
        }

        const sitemap = fs.readFileSync(sitemapPath, 'utf8');
        const urls = sitemap.match(/<loc>(.*?)<\/loc>/g).map(l => l.replace(/<\/?loc>/g, ''));
        
        console.log(`Submitting ${urls.length} URLs to IndexNow...`);

        // Batch submit (IndexNow allows up to 10,000 URLs)
        const response = await fetch('https://www.bing.com/indexnow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                host: "n8nera.tech",
                key: KEY,
                keyLocation: KEY_LOCATION,
                urlList: urls
            })
        });

        if (response.ok) {
            console.log("✅ IndexNow submission successful!");
        } else {
            console.error("❌ IndexNow submission failed:", await response.text());
        }
    } catch (e) {
        console.error("❌ IndexNow Error:", e);
    }
}

submitToIndexNow();
