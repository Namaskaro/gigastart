import ozonData from '../../../tableConvert.com_p11rth.json';
import { OzonRow, parseOzonData, uploadOzonData } from '../../../server/gigachat/upload';

export async function POST(req: Request) {
  // console.log('📦 ozonData:', ozonData);
  const ozonDataTitleIsEmpty = ozonData.some((data) => data.title === '');
  console.log(ozonDataTitleIsEmpty);

  const rows: OzonRow[] = parseOzonData(ozonData);
  console.log('🔍 rows after parsing:', rows.slice(0, 3)); // первые 3
  await uploadOzonData(rows);

  return new Response(JSON.stringify({ success: true }));
}
