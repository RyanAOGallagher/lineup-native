export interface Festival {
  id: string;
  name: string;
  university: string;
  description: string;
  image: string;
  startDate: string;
  endDate: string;
  instagram?: string;
  type: 'university' | 'cultural';
  location: {
    name: string;
    address: string;
    city: string;
    province: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  performers: string[];
  schedule: {
    date: string;
    events: {
      time: string;
      performer: string;
      stage: string;
    }[];
  }[];
  ticketInfo: {
    price: number;
    available: boolean;
    url?: string;
  };
  gallery: string[];
  rating: number;
  reviews: {
    id: string;
    user: string;
    date: string;
    rating: number;
    comment: string;
    photos?: string[];
  }[];
  discussions?: {
    id: string;
    user: string;
    content: string;
    date: string;
    likes: number;
    isLiked: boolean;
    comments: {
      user: string;
      content: string;
      date: string;
    }[];
  }[];
}
