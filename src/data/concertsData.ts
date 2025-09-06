import { StaticImageData } from 'next/image';

export interface Concert {
  id: string;
  artist: string;
  title: string;
  date: string;
  time: string;
  genre: string;
  price: string;
  imageUrl: string;
  isLive: boolean;
  viewers: number;
  description: string;
}

export const upcomingConcerts: Concert[] = [
  {
    id: '1',
    artist: 'Indochine',
    title: 'Tour Panorama 2025',
    date: '15 octobre 2025',
    time: '20:00',
    genre: 'Rock',
    price: '35,00 €',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    isLive: false,
    viewers: 0,
    description: 'Indochine revient avec une tournée exceptionnelle pour célébrer son dernier album. Un show immersif avec des effets visuels époustouflants.'
  },
  {
    id: '2',
    artist: 'Pomme',
    title: 'Consolation Tour',
    date: '20 octobre 2025',
    time: '19:30',
    genre: 'Pop',
    price: '29,50 €',
    imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    isLive: false,
    viewers: 0,
    description: 'Découvrez Pomme dans une ambiance intimiste pour un concert exceptionnel où elle présentera son nouvel album.'
  },
  {
    id: '3',
    artist: 'Justice',
    title: 'Planète Électro',
    date: '05 novembre 2025',
    time: '21:00',
    genre: 'Électronique',
    price: '42,00 €',
    imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    isLive: false,
    viewers: 0,
    description: 'Une soirée électro avec le duo français Justice qui promet un show visuel et sonore hors du commun.'
  }
];

export const liveConcerts: Concert[] = [
  {
    id: '4',
    artist: 'Angèle',
    title: 'Nonante-Cinq Tour',
    date: 'En direct',
    time: 'Maintenant',
    genre: 'Pop',
    price: '25,00 €',
    imageUrl: 'https://images.unsplash.com/photo-1574953496793-86885b002e3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    isLive: true,
    viewers: 12543,
    description: 'Angèle en concert exclusif depuis Bruxelles avec tous ses tubes et son énergie contagieuse.'
  },
  {
    id: '5',
    artist: 'Orelsan',
    title: 'Civilisation Tour',
    date: 'En direct',
    time: 'Maintenant',
    genre: 'Rap',
    price: '30,00 €',
    imageUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    isLive: true,
    viewers: 18290,
    description: 'Orelsan enflamme la scène avec son flow unique et ses textes percutants. À ne pas manquer!'
  }
];

export const popularArtists = [
  {
    id: '1',
    name: 'Stromae',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    genre: 'Électro-Pop'
  },
  {
    id: '2',
    name: 'Aya Nakamura',
    imageUrl: 'https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    genre: 'R&B, Afrobeat'
  },
  {
    id: '3',
    name: 'Phoenix',
    imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    genre: 'Indie Rock'
  },
  {
    id: '4',
    name: 'Clara Luciani',
    imageUrl: 'https://images.unsplash.com/photo-1549213783-8284d0336c4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80',
    genre: 'Pop Française'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Marie D.',
    comment: "J'adore pouvoir regarder mes artistes préférés en concert depuis chez moi. La qualité du streaming est exceptionnelle!",
    rating: 5
  },
  {
    id: '2',
    name: 'Thomas B.',
    comment: "Facile à utiliser et prix abordables pour des concerts de qualité. Je recommande à tous les passionnés de musique!",
    rating: 4
  },
  {
    id: '3',
    name: 'Sophie L.',
    comment: "Une révolution pour les fans qui ne peuvent pas se déplacer aux concerts. Merci pour cette plateforme incroyable!",
    rating: 5
  }
];

export const genres = [
  'Pop', 'Rock', 'Électronique', 'Rap', 'R&B', 'Jazz', 'Classique', 'Metal', 'Folk', 'Indie'
];

export const stats = {
  artistsCount: 2300,
  concertsCount: 15200,
  countriesCount: 65,
  usersCount: '2.5M'
};
