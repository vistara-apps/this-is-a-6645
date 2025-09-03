import axios from 'axios';

// Mock data for development - in production would use real Jikan API
const mockAnimeData = [
  {
    mal_id: 1,
    title: "Demon Slayer: Kimetsu no Yaiba",
    synopsis: "Ever since the death of his father, the burden of supporting the family has fallen upon Tanjirou Kamado's shoulders...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/1286/99889t.jpg"
      }
    },
    score: 8.7,
    genres: [{ name: "Action" }, { name: "Drama" }, { name: "Supernatural" }],
    episodes: 26,
    status: "Finished Airing",
    aired: { string: "Apr 6, 2019 to Sep 28, 2019" }
  },
  {
    mal_id: 2,
    title: "Attack on Titan",
    synopsis: "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called titans...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/10/47347t.jpg"
      }
    },
    score: 9.0,
    genres: [{ name: "Action" }, { name: "Drama" }, { name: "Fantasy" }],
    episodes: 25,
    status: "Finished Airing",
    aired: { string: "Apr 7, 2013 to Sep 29, 2013" }
  },
  {
    mal_id: 3,
    title: "Jujutsu Kaisen",
    synopsis: "Idly indulging in baseless paranormal activities with the Occult Club, high schooler Yuuji Itadori...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/1171/109222t.jpg"
      }
    },
    score: 8.6,
    genres: [{ name: "Action" }, { name: "School" }, { name: "Supernatural" }],
    episodes: 24,
    status: "Finished Airing",
    aired: { string: "Oct 3, 2020 to Mar 27, 2021" }
  },
  {
    mal_id: 4,
    title: "My Hero Academia",
    synopsis: "The appearance of 'quirks,' newly discovered super powers, has been steadily increasing over the years...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/10/78745t.jpg"
      }
    },
    score: 7.9,
    genres: [{ name: "Action" }, { name: "School" }, { name: "Super Power" }],
    episodes: 13,
    status: "Finished Airing",
    aired: { string: "Apr 3, 2016 to Jun 26, 2016" }
  },
  {
    mal_id: 5,
    title: "One Piece",
    synopsis: "Gol D. Roger was known as the Pirate King, the strongest and most infamous being to have sailed the Grand Line...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/6/73245t.jpg"
      }
    },
    score: 9.1,
    genres: [{ name: "Action" }, { name: "Adventure" }, { name: "Comedy" }],
    episodes: 1000,
    status: "Currently Airing",
    aired: { string: "Oct 20, 1999 to ?" }
  },
  {
    mal_id: 6,
    title: "Naruto",
    synopsis: "Moments prior to Naruto Uzumaki's birth, a huge demon known as the Kyuubi, the Nine-Tailed Fox...",
    images: {
      jpg: {
        image_url: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
        small_image_url: "https://cdn.myanimelist.net/images/anime/13/17405t.jpg"
      }
    },
    score: 8.3,
    genres: [{ name: "Action" }, { name: "Martial Arts" }, { name: "Shounen" }],
    episodes: 720,
    status: "Finished Airing",
    aired: { string: "Oct 3, 2002 to Feb 8, 2007" }
  }
];

const BASE_URL = 'https://api.jikan.moe/v4';

class AnimeService {
  async getPopularAnime() {
    try {
      // In development, return mock data
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        return new Promise(resolve => 
          setTimeout(() => resolve(mockAnimeData), 1000)
        );
      }
      
      const response = await axios.get(`${BASE_URL}/top/anime?limit=20`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching popular anime:', error);
      return mockAnimeData; // Fallback to mock data
    }
  }

  async searchAnime(query) {
    try {
      // In development, filter mock data
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        return new Promise(resolve => 
          setTimeout(() => {
            const filtered = mockAnimeData.filter(anime =>
              anime.title.toLowerCase().includes(query.toLowerCase())
            );
            resolve(filtered);
          }, 800)
        );
      }
      
      const response = await axios.get(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=20`);
      return response.data.data;
    } catch (error) {
      console.error('Error searching anime:', error);
      return mockAnimeData.filter(anime =>
        anime.title.toLowerCase().includes(query.toLowerCase())
      );
    }
  }

  async getAnimeById(id) {
    try {
      if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        return new Promise(resolve => 
          setTimeout(() => {
            const anime = mockAnimeData.find(a => a.mal_id === parseInt(id));
            resolve(anime || mockAnimeData[0]);
          }, 500)
        );
      }
      
      const response = await axios.get(`${BASE_URL}/anime/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching anime details:', error);
      return mockAnimeData[0];
    }
  }
}

export const animeService = new AnimeService();

