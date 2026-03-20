import { NextResponse } from 'next/server';

export async function GET() {
  const BREVO_API_KEY = process.env.BREVO_API_KEY;

  try {
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'GET',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    
    // Devolvemos solo lo que necesitamos: email y fecha de suscripción
    const subscribers = data.contacts.map(c => ({
      email: c.email,
      date: new Date(c.createdAt).toLocaleDateString('es-ES'),
    }));

    return NextResponse.json(subscribers);
  } catch (error) {
    return NextResponse.json({ error: 'No se pudo conectar con Brevo' }, { status: 500 });
  }
}