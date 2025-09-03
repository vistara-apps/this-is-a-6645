import { json } from '@remix-run/node';
import { searchAnime } from '../services/animeService.server';

export async function loader({ request }) {
  const url = new URL(request.url);
  const query = url.searchParams.get('q');
  const limit = parseInt(url.searchParams.get('limit') || '20', 10);
  
  if (!query) {
    return json({ data: [] });
  }
  
  try {
    const data = await searchAnime(query, limit);
    return json({ data });
  } catch (error) {
    console.error('Error searching anime:', error);
    return json({ error: 'Failed to search anime' }, { status: 500 });
  }
}

