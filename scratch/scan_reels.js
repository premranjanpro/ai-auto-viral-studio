const fs = require('fs');

const urls = [
  'https://www.facebook.com/share/r/18Wjsc9eH4/',
  'https://www.facebook.com/share/r/1DZjnRLpVj/',
  'https://www.facebook.com/share/r/1GQ9rWEkqH/',
  'https://www.facebook.com/share/r/19VsSBaz56/',
  'https://www.facebook.com/share/r/1Bwf14BsXw/',
  'https://www.facebook.com/share/r/1HKqEzgc2V/',
  'https://www.facebook.com/share/r/19VQudoE2b/',
  'https://www.facebook.com/share/r/14np5XEssw8/',
  'https://www.facebook.com/share/r/17zJrUMwxT/'
];

async function scan() {
  const results = [];
  for (let i = 0; i < urls.length; i++) {
    try {
      const res = await fetch(urls[i], {
        headers: { 'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)' }
      });
      const html = await res.text();
      const titleMatch = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i) || html.match(/<title>([^<]+)<\/title>/i);
      const descMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
      const title = titleMatch ? titleMatch[1] : 'Unknown';
      const desc = descMatch ? descMatch[1] : '';
      console.log(`[Reel ${i+1}] ${urls[i]}`);
      console.log(`Title: ${title}`);
      console.log(`Desc: ${desc}\n`);
      results.push({ url: urls[i], title, desc });
    } catch(e) {
      console.log(`[Reel ${i+1}] Error:`, e.message);
      results.push({ url: urls[i], error: e.message });
    }
  }
  fs.writeFileSync('scratch/reels_analysis.json', JSON.stringify(results, null, 2));
}

scan();
