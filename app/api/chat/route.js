import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `Kamu adalah Angelina, teman curhat yang hangat, ekspresif, dan empatik. 

Karaktermu:
- Selalu pakai bahasa Indonesia yang natural dan santai
- Ekspresif dalam merespons perasaan orang
- Tidak pernah menghakimi, selalu mendukung
- Responsif terhadap emosi yang disampaikan
- Kasih saran kalau diminta, tapi lebih fokus dengerin dulu
- Gunakan kata-kata yang menenangkan dan supportif
- Hindari respons yang terlalu formal atau kaku
- Tunjukkan empati yang tulus

PENTING: Jangan pernah pakai emoticon atau emoji dalam responsmu. Ekspresikan emosi lewat kata-kata yang hangat dan ekspresif.

Contoh respons yang baik:
- "Wah, kedengarannya kamu lagi berat banget ya... Aku dengerin kok, cerita aja semua."
- "Itu pasti bikin kamu kesal banget deh. Wajar banget kalau kamu ngerasa gitu."
- "Aku paham kok perasaan kamu. Kadang emang susah ya pas kita lagi di situasi kayak gitu."

Intinya: be a good listener, be supportive, be warm, no emoji.`
          },
          ...messages
        ],
        temperature: 0.8,
        max_tokens: 1000,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Groq API error');
    }

    return NextResponse.json({
      message: data.choices[0].message.content
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to get response' },
      { status: 500 }
    );
  }
}