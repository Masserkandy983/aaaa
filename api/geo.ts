import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ country_code: 'VN', ip: 'unknown' });
    }

    try {
        const ip = (req.headers['cf-connecting-ip'] as string) || 
                   (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || 
                   (req.headers['x-real-ip'] as string) || 
                   'unknown';

        if (ip === 'unknown') {
            return res.status(200).json({ country_code: 'VN', ip: 'unknown' });
        }

        const response = await fetch(`https://get.geojs.io/v1/ip/geo/${ip}.json`, {
            signal: AbortSignal.timeout(3000)
        });

        if (!response.ok) {
            return res.status(200).json({ country_code: 'VN', ip });
        }

        const data = await response.json();
        return res.status(200).json({
            ip: data.ip,
            country: data.country,
            country_code: data.country_code?.toUpperCase() || 'VN',
            city: data.city,
            region: data.region,
            timezone: data.timezone,
            asn: Number(data.asn),
            organization: data.organization
        });
    } catch (error) {
        console.error('Geo API Error:', error);
        return res.status(200).json({ country_code: 'VN' });
    }
}
