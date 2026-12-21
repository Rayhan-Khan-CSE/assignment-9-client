import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '../../../lib/stripe'
import { getUserSession } from '@/lib/server'
export async function POST() {
    const userSession = await getUserSession();
    try {
        const headersList = await headers()
        const origin = headersList.get('origin')
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: 'price_1UmyjXJPfo1f0Sq8K9Z1Gvke',
                    quantity: 1,
                },
            ],
            mode: 'payment',
            customer_email: userSession?.user?.email,
            metadata: {
                userId: userSession?.user?.id,
            },
            success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            integration_identifier: "pizzahub001",
        });
        return NextResponse.redirect(session.url, 303)
    } catch (err) {
        return NextResponse.json(
            { error: err.message },
            { status: err.statusCode || 500 }
        )
    }
}