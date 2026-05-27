import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const token = Date.now();
    const isProduction = process.env.NODE_ENV === 'production';
    
    // Set cookie headers manually since we don't have NextResponse
    res.setHeader(
        'Set-Cookie', 
        `token=${token}; HttpOnly; ${isProduction ? 'Secure;' : ''} Max-Age=300; Path=/; SameSite=Lax`
    );

    return res.status(200).json({});
}
