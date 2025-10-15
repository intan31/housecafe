import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const url = new URL(request.url);
    const action = url.searchParams.get('action');
    const id = url.searchParams.get('id');

    let apiUrl = `https://tripnesia-vm51.vercel.app/api/bookings?action=${action}`;
    if (id) apiUrl += `&id=${id}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        return NextResponse.json(data, {
            headers: {
                'Access-Control-Allow-Origin': '*',
            },
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch external API' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const url = new URL(request.url);
    const action = url.searchParams.get('action');
    const id = url.searchParams.get('id');

    let apiUrl = `https://tripnesia-vm51.vercel.app/api/bookings?action=${action}`;
    if (id) apiUrl += `&id=${id}`;

    try {
        // Untuk DELETE, gunakan method DELETE tanpa body (biasanya)
        if (action === 'delete') {
            const response = await fetch(apiUrl, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            return NextResponse.json(data, {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                },
            });
        }

        // Untuk create atau update, tetap pakai POST dengan body
        const body = await request.json();
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        const data = await response.json();

        return NextResponse.json(data, {
            headers: {
                'Access-Control-Allow-Origin': '*',
            },
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch external API' }, { status: 500 });
    }
}
