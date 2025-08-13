import { Festival } from '@/types/festival';

export const festivals: Festival[] = [
  {
    id: '1',
    name: 'Seoul University Spring Festival',
    university: 'Seoul National University',
    type: 'university',
    description:
      'The biggest annual spring festival at Seoul National University featuring famous K-pop artists, food stalls, and student performances.',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
    startDate: '2025-06-01',
    endDate: '2025-06-04',
    instagram: 'https://www.instagram.com/kaist_kamf/',
    location: {
      name: 'SNU Main Campus',
      address: '1 Gwanak-ro, Gwanak-gu',
      city: 'Seoul',
      province: 'Seoul',
      coordinates: {
        latitude: 37.4563,
        longitude: 126.95,
      },
    },
    performers: ['Red Velvet', 'Zico', 'NewJeans', 'Seventeen'],
    schedule: [
      {
        date: '2025-06-01',
        events: [
          {
            time: '17:00',
            performer: 'Student Bands',
            stage: 'Main Stage',
          },
          {
            time: '19:00',
            performer: 'NewJeans',
            stage: 'Main Stage',
          },
        ],
      },
      {
        date: '2025-06-02',
        events: [
          {
            time: '18:00',
            performer: 'Zico',
            stage: 'Main Stage',
          },
          {
            time: '20:00',
            performer: 'Red Velvet',
            stage: 'Main Stage',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 30000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'https://images.pexels.com/photos/1154189/pexels-photo-1154189.jpeg',
      'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg',
    ],
    rating: 4.7,
    reviews: [
      {
        id: 'r1',
        user: 'KimJiWon',
        date: '2024-05-28',
        rating: 4.8,
        comment: 'Amazing performances and great atmosphere!',
      },
      {
        id: 'r2',
        user: 'ParkMinHo',
        date: '2024-05-27',
        rating: 4.6,
        comment: 'Well organized and fun event!',
      },
    ],
    discussions: [
      {
        id: 'd1',
        user: 'LeeJiWon',
        content:
          "Anyone want to go together? I'm looking for a group to enjoy the festival with!",
        date: '2024-05-25',
        likes: 12,
        isLiked: false,
        comments: [
          {
            user: 'ParkMinHo',
            content: "I'm going! Let's meet up!",
            date: '2024-05-25',
          },
          {
            user: 'KimSooJin',
            content: 'Count me in too!',
            date: '2024-05-26',
          },
        ],
      },
      {
        id: 'd2',
        user: 'ChoiYoonA',
        content:
          "What time are you all planning to arrive? I want to make sure I don't miss Red Velvet!",
        date: '2024-05-26',
        likes: 8,
        isLiked: false,
        comments: [
          {
            user: 'JungHaeIn',
            content:
              "I'm planning to get there around 4 PM to get a good spot!",
            date: '2024-05-26',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Yonsei Akaraka Festival',
    university: 'Yonsei University',
    type: 'university',
    description:
      "Akaraka is Yonsei University's legendary festival known for its amazing performances and school spirit.",
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
    startDate: '2025-06-05',
    endDate: '2025-06-10',
    instagram: 'https://www.instagram.com/kaist_kamf/',
    location: {
      name: 'Yonsei University Campus',
      address: '50 Yonsei-ro, Seodaemun-gu',
      city: 'Seoul',
      province: 'Seoul',
      coordinates: {
        latitude: 37.5665,
        longitude: 126.978,
      },
    },
    performers: ['IU', 'BTS', 'Mamamoo', 'DPR Live'],
    schedule: [
      {
        date: '2025-06-07',
        events: [
          {
            time: '18:00',
            performer: 'Student Performances',
            stage: 'Main Square',
          },
          {
            time: '20:00',
            performer: 'Mamamoo',
            stage: 'Main Square',
          },
        ],
      },
      {
        date: '2025-06-08',
        events: [
          {
            time: '19:00',
            performer: 'IU',
            stage: 'Main Square',
          },
          {
            time: '21:00',
            performer: 'BTS',
            stage: 'Main Square',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 40000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/1540338/pexels-photo-1540338.jpeg',
      'https://images.pexels.com/photos/1190293/pexels-photo-1190293.jpeg',
    ],
    rating: 4.9,
    reviews: [
      {
        id: 'r3',
        user: 'LeeJiHoon',
        date: '2024-05-26',
        rating: 5,
        comment:
          'Best university festival in Korea! BTS performance was unforgettable!',
      },
      {
        id: 'r4',
        user: 'JangSooJin',
        date: '2024-05-25',
        rating: 4.8,
        comment: 'Amazing atmosphere and great performances. Highly recommend!',
      },
    ],
  },
  {
    id: '3',
    name: 'Korea University Ipselenti',
    university: 'Korea University',
    type: 'university',
    description:
      "Ipselenti is Korea University's annual festival featuring top artists and traditional cheering events.",
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
    startDate: '2025-06-05',
    endDate: '2025-06-10',
    instagram: 'https://www.instagram.com/kaist_kamf/',
    location: {
      name: 'Korea University Campus',
      address: '145 Anam-ro, Seongbuk-gu',
      city: 'Seoul',
      province: 'Seoul',
      coordinates: {
        latitude: 37.5898,
        longitude: 127.032,
      },
    },
    performers: ['TWICE', 'PSY', 'AKMU', 'Stray Kids'],
    schedule: [
      {
        date: '2025-06-07',
        events: [
          {
            time: '17:30',
            performer: 'Traditional KU Cheering',
            stage: 'Tiger Plaza',
          },
          {
            time: '19:30',
            performer: 'AKMU',
            stage: 'Tiger Plaza',
          },
        ],
      },
      {
        date: '2025-06-08',
        events: [
          {
            time: '18:30',
            performer: 'TWICE',
            stage: 'Tiger Plaza',
          },
          {
            time: '20:30',
            performer: 'PSY',
            stage: 'Tiger Plaza',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 35000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/1154192/pexels-photo-1154192.jpeg',
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
    ],
    rating: 4.8,
    reviews: [
      {
        id: 'r5',
        user: 'KimTaeHo',
        date: '2024-05-24',
        rating: 5,
        comment:
          'The traditional cheering was the highlight for me! Fantastic energy!',
      },
      {
        id: 'r6',
        user: 'ChoiYoona',
        date: '2024-05-23',
        rating: 4.7,
        comment:
          "PSY's performance was incredible! The whole crowd was jumping!",
      },
    ],
  },
  {
    id: '4',
    name: 'KAIST Tech Festival',
    university: 'KAIST',
    type: 'university',
    description:
      'A unique festival combining technology showcases with musical performances and interactive exhibits.',
    image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg',
    startDate: '2025-06-12',
    endDate: '2025-06-15',
    instagram: 'https://www.instagram.com/kaist_kamf/',
    location: {
      name: 'KAIST Main Campus',
      address: '291 Daehak-ro, Yuseong-gu',
      city: 'Daejeon',
      province: 'Chungcheongnam-do',
      coordinates: {
        latitude: 36.3732,
        longitude: 127.3603,
      },
    },
    performers: ['Dynamic Duo', 'Epik High', 'Heize', 'Tech Startups'],
    schedule: [
      {
        date: '2025-06-12',
        events: [
          {
            time: '13:00',
            performer: 'Technology Showcase',
            stage: 'Innovation Hall',
          },
          {
            time: '19:00',
            performer: 'Heize',
            stage: 'Main Stage',
          },
        ],
      },
      {
        date: '2025-06-13',
        events: [
          {
            time: '14:00',
            performer: 'Startup Pitches',
            stage: 'Innovation Hall',
          },
          {
            time: '20:00',
            performer: 'Dynamic Duo & Epik High',
            stage: 'Main Stage',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 25000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
      'https://images.pexels.com/photos/4031818/pexels-photo-4031818.jpeg',
      'https://images.pexels.com/photos/3923031/pexels-photo-3923031.jpeg',
    ],
    rating: 4.6,
    reviews: [
      {
        id: 'r7',
        user: 'ParkSunHo',
        date: '2024-06-13',
        rating: 4.5,
        comment:
          'Fantastic blend of technology and music! The robot demonstrations were amazing.',
      },
      {
        id: 'r8',
        user: 'KimMinSeo',
        date: '2024-06-12',
        rating: 4.7,
        comment:
          "Epik High's performance was the perfect end to a day of tech innovation!",
      },
    ],
  },
  {
    id: '5',
    name: 'Busan University Sea Festival',
    university: 'Pusan National University',
    type: 'university',
    description:
      'Annual beachside festival with live performances, water sports, and fireworks.',
    image: 'https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg',
    startDate: '2025-06-12',
    endDate: '2025-06-15',
    instagram: 'https://www.instagram.com/kaist_kamf/',
    location: {
      name: 'Haeundae Beach',
      address: 'Haeundae-gu',
      city: 'Busan',
      province: 'Gyeongsangnam-do',
      coordinates: {
        latitude: 35.1586,
        longitude: 129.1603,
      },
    },
    performers: ['Jay Park', 'BIBI', 'Simon Dominic', 'Jessi'],
    schedule: [
      {
        date: '2025-06-12',
        events: [
          {
            time: '16:00',
            performer: 'Beach Sports Competition',
            stage: 'Beach Arena',
          },
          {
            time: '20:00',
            performer: 'BIBI',
            stage: 'Seaside Stage',
          },
        ],
      },
      {
        date: '2025-06-13',
        events: [
          {
            time: '19:00',
            performer: 'Jay Park & Simon Dominic',
            stage: 'Seaside Stage',
          },
          {
            time: '21:30',
            performer: 'Fireworks Show',
            stage: 'Haeundae Beach',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 30000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/765126/pexels-photo-765126.jpeg',
      'https://images.pexels.com/photos/976886/pexels-photo-976886.jpeg',
      'https://images.pexels.com/photos/2362004/pexels-photo-2362004.jpeg',
    ],
    rating: 4.8,
    reviews: [
      {
        id: 'r9',
        user: 'LeeJiHoon',
        date: '2024-05-26',
        rating: 5,
        comment:
          'Best university festival in Korea! BTS performance was unforgettable!',
      },
      {
        id: 'r10',
        user: 'JangSooJin',
        date: '2024-05-25',
        rating: 4.8,
        comment: 'Amazing atmosphere and great performances. Highly recommend!',
      },
    ],
  },
  {
    id: '6',
    name: 'Seoul Lantern Festival',
    university: 'City of Seoul',
    type: 'cultural',
    description:
      'Annual cultural festival featuring thousands of traditional and modern lanterns along the Cheonggyecheon Stream.',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
    startDate: '2025-11-01',
    endDate: '2025-11-15',
    instagram: 'https://www.instagram.com/seoullanternfestival/',
    location: {
      name: 'Cheonggyecheon Stream',
      address: 'Cheonggyecheon-ro, Jongno-gu',
      city: 'Seoul',
      province: 'Seoul',
      coordinates: {
        latitude: 37.5692,
        longitude: 126.978,
      },
    },
    performers: [
      'Traditional Performers',
      'Cultural Artists',
      'Local Musicians',
    ],
    schedule: [
      {
        date: '2025-11-01',
        events: [
          {
            time: '18:00',
            performer: 'Opening Ceremony',
            stage: 'Main Stage',
          },
          {
            time: '19:00',
            performer: 'Traditional Dance Performance',
            stage: 'Main Stage',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 0,
      available: true,
    },
    gallery: [
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'https://images.pexels.com/photos/1154189/pexels-photo-1154189.jpeg',
      'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg',
    ],
    rating: 4.8,
    reviews: [
      {
        id: 'r11',
        user: 'KimJiYoung',
        date: '2024-11-15',
        rating: 5,
        comment: 'Beautiful lanterns and amazing cultural experience!',
      },
    ],
  },
  {
    id: '7',
    name: 'Busan International Film Festival',
    university: 'Busan Metropolitan City',
    type: 'cultural',
    description:
      "Asia's largest film festival showcasing international and Korean cinema.",
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
    startDate: '2025-10-01',
    endDate: '2025-10-10',
    instagram: 'https://www.instagram.com/biff_official/',
    location: {
      name: 'Busan Cinema Center',
      address: '120 Suyeonggangbyeon-daero, Haeundae-gu',
      city: 'Busan',
      province: 'Gyeongsangnam-do',
      coordinates: {
        latitude: 35.1586,
        longitude: 129.1603,
      },
    },
    performers: ['International Filmmakers', 'Korean Actors', 'Film Critics'],
    schedule: [
      {
        date: '2025-10-01',
        events: [
          {
            time: '19:00',
            performer: 'Opening Ceremony',
            stage: 'Main Theater',
          },
          {
            time: '20:00',
            performer: 'Opening Film Screening',
            stage: 'Main Theater',
          },
        ],
      },
    ],
    ticketInfo: {
      price: 15000,
      available: true,
      url: 'https://ticket.example.com',
    },
    gallery: [
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/1540338/pexels-photo-1540338.jpeg',
      'https://images.pexels.com/photos/1190293/pexels-photo-1190293.jpeg',
    ],
    rating: 4.9,
    reviews: [
      {
        id: 'r12',
        user: 'ParkMinHo',
        date: '2024-10-10',
        rating: 5,
        comment: 'Amazing selection of films and great atmosphere!',
      },
    ],
  },
];
