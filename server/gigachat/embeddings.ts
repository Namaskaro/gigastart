import { GigaChatEmbeddings } from 'langchain-gigachat';
import { httpsAgent } from './agent';

export async function generateEmbeddings(value: string[]) {
  const embeddings = new GigaChatEmbeddings({
    credentials: process.env.GIGA_AUTH_KEY,
    httpsAgent,
  });

  const embedded = await embeddings.embedDocuments(value);
  console.log(embedded);
  return embedded;
}

export async function generateEmbedding(value: string) {
  const embeddings = new GigaChatEmbeddings({
    credentials: process.env.GIGA_AUTH_KEY,
    httpsAgent,
  });
  await embeddings.embedQuery(value);
}
