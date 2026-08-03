import { headers } from 'next/headers';
import { getStripe } from '@/lib/stripe';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req:Request) {
  const stripe=getStripe(); const secret=process.env.STRIPE_WEBHOOK_SECRET; if(!secret) return new Response('Webhook não configurado',{status:500});
  const signature=(await headers()).get('stripe-signature'); if(!signature) return new Response('Sem assinatura',{status:400});
  let event; try { event=stripe.webhooks.constructEvent(await req.text(),signature,secret); } catch { return new Response('Assinatura inválida',{status:400}); }
  const db=getSupabaseAdmin();
  if(event.type==='checkout.session.completed') {
    const session=event.data.object; const bookingId=session.metadata?.booking_id; const gameId=session.metadata?.game_id;
    if(bookingId&&gameId) {
      const {data:game}=await db.from('games').select('capacity').eq('id',gameId).single();
      const {count}=await db.from('bookings').select('*',{count:'exact',head:true}).eq('game_id',gameId).eq('status','paid');
      const status=(count||0)<(game?.capacity||0)?'paid':'waitlist';
      await db.from('bookings').update({status,paid_at:new Date().toISOString(),stripe_payment_intent_id:String(session.payment_intent||'')}).eq('id',bookingId).eq('status','pending');
    }
  }
  if(event.type==='checkout.session.expired') {
    const bookingId=event.data.object.metadata?.booking_id; if(bookingId) await db.from('bookings').update({status:'cancelled'}).eq('id',bookingId).eq('status','pending');
  }
  return new Response('ok');
}
