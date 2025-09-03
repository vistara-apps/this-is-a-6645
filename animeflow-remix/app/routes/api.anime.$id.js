import { json } from '@remix-run/node';
import { getAnimeById } from '../services/animeService.server';

export async function loader({ params }) {
  const { id } = params;
  
  if (!id) {
    return json({ error: 'Anime ID is required' }, { status: 400 });
  }
  
  try {
    const data = await getAnimeById(id);
    return json({ data });
  } catch (error) {
    console.error('Error fetching anime details:', error);
    return json({ error: 'Failed to fetch anime details' }, { status: 500 });
  }
}

