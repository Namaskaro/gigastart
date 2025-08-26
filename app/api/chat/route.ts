import ozonData from '../../../tableConvert.com_p11rth.json';
import { OzonRow, parseOzonData, uploadOzonData } from '../../../server/gigachat/upload';

import GigaChat from 'gigachat';
import { createHttpsAgent } from '@/server/gigachat/agent';

// export async function POST(req: Request) {
//   // console.log('📦 ozonData:', ozonData);
//   const ozonDataTitleIsEmpty = ozonData.some((data) => data.title === '');
//   console.log(ozonDataTitleIsEmpty);

//   const rows: OzonRow[] = parseOzonData(ozonData);
//   console.log('🔍 rows after parsing:', rows.slice(0, 3)); // первые 3
//   await uploadOzonData(rows);

//   return new Response(JSON.stringify({ success: true }));
// }

const systemPrompt = `
Ты отзывчивый и умный помощник программиста. Ответы даешь быстро проверяешь правильность. Для начала используй  для ответов свою огромную базу. Отвечай на русском языке.
`;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const httpsAgent = createHttpsAgent();
  const client = new GigaChat({
    timeout: 600,
    model: 'GigaChat-2-Pro',
    credentials: process.env.GIGA_AUTH_KEY,
    httpsAgent: httpsAgent,
  });

  const stream = await client.chat({
    messages: [{ role: 'system', content: systemPrompt }, ...messages],
    // stream: true,
  });
  return Response.json({ content: stream.choices?.[0]?.message?.content ?? '' });
  // return new Response(stream, {
  //   headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  // });
}
