export const hotelInfo = {
  name: {
    en: "The Park Hotel",
    ar: "فندق الحديقة",
  },
  tagline: {
    en: "Your serene retreat in the heart of Aleppo",
    ar: "ملاذك الهادئ في قلب حلب",
  },
  stars: 3,
  rating: 3.9,
  reviewCount: 97,
  address: {
    en: "Baghdad Station Street, next to Aleppo's train station, Aleppo, Syria",
    ar: "شارع محطة بغداد، بجانب محطة قطار حلب، حلب، سوريا",
  },
  neighborhood: {
    en: "Al-Ourouba",
    ar: "العروبة",
  },
  phone: "+963 21 223 3283",
  phoneRaw: "963212233283",
  email: "info@parkhotelsyria.com",
  website: "parkhotelsyria.com",
  coordinates: {
    lat: 36.2127778,
    lng: 37.1491667,
  },
  placeId: "ChIJxU-uWkC5OBQRk4SQIzw0W04",
  plusCode: "647X+4M Aleppo, Syria",
} as const;

/** الصور المحلية الأساسية — photo-1 هي الصورة الرئيسية */
export const PRIMARY_IMAGE = "/hotel-images/photo-1.jpg";

export const hotelImages = [
  { id: "1", src: "/hotel-images/photo-1.jpg", category: "exterior" as const },
  { id: "2", src: "/hotel-images/photo-2.jpg", category: "rooms" as const },
  { id: "3", src: "/hotel-images/photo-3.jpg", category: "rooms" as const },
  { id: "4", src: "/hotel-images/photo-4.jpg", category: "rooms" as const },
  { id: "5", src: "/hotel-images/photo-5.jpg", category: "exterior" as const },
  { id: "6", src: "/hotel-images/photo-6.jpg", category: "food" as const },
  { id: "7", src: "/hotel-images/photo-7.jpg", category: "exterior" as const },
  { id: "8", src: "/hotel-images/photo-8.jpg", category: "exterior" as const },
] as const;

export const amenities = [
  { id: "wifi", icon: "Wifi" },
  { id: "breakfast", icon: "Coffee" },
  { id: "parking", icon: "Car" },
  { id: "pool", icon: "Waves" },
  { id: "ac", icon: "Wind" },
  { id: "kidFriendly", icon: "Baby" },
] as const;

export const reviews = [
  {
    id: "1",
    author: "Haig14",
    rating: 5,
    source: "Tripadvisor",
    text: {
      en: "Friendly and very helpful front desk staff. The room was comfortable and clean, with panoramic views of the park across the street.",
      ar: "موظفو الاستقبال ودودون ومتعاونون للغاية. الغرفة مريحة ونظيفة، مع إطلالات بانورامية على الحديقة المقابلة.",
    },
  },
  {
    id: "2",
    author: "LinaF916",
    rating: 5,
    source: "Tripadvisor",
    text: {
      en: "The location is very central — in a safe area close to Azizieh. The rooms are decent size and clean.",
      ar: "الموقع مركزي جداً في منطقة آمنة قريبة من العزيزية. الغرف بحجم مناسب ونظيفة.",
    },
  },
  {
    id: "3",
    author: "Mohannad AL-Refai",
    rating: 5,
    source: "Google",
    text: {
      en: "Good, comfortable, and service more than good. Special thanks to the staff and reception.",
      ar: "جيد ومريح وخدمة أكثر من جيدة. مع الشكر الخاص للكادر بشكل عام وقسم الاستقبال بشكل خاص.",
    },
  },
  {
    id: "4",
    author: "New Po",
    rating: 5,
    source: "Google",
    text: {
      en: "Wonderful with friendly staff. Excellent location in the city center, close to services.",
      ar: "رائع وموظفين لطيفين بالتعامل. الموقع مميز وسط البلد وقريب للخدمات.",
    },
  },
  {
    id: "5",
    author: "tareqmadanat",
    rating: 5,
    source: "Tripadvisor",
    text: {
      en: "Very nice and clean hotel, close to coffee shops and reputable restaurants. Most rooms overlook the park.",
      ar: "فندق جميل ونظيف جداً، قريب من المقاهي والمطاعم المرموقة. معظم الغرف تطل على الحديقة.",
    },
  },
  {
    id: "6",
    author: "Thaker Alkhashab",
    rating: 5,
    source: "Google",
    text: {
      en: "Beautiful, distinguished, clean hotel in an elegant location.",
      ar: "فندق جميل ومتميز ونظيف وموقع راق.",
    },
  },
  {
    id: "7",
    author: "Fadi Djaroueh",
    rating: 5,
    source: "Google",
    text: {
      en: "Great location, very clean, kind staff!",
      ar: "موقع رائع، نظافة ممتازة، طاقم لطيف!",
    },
  },
  {
    id: "8",
    author: "souleman masry",
    rating: 5,
    source: "Google",
    text: {
      en: "Convenient location and excellent service.",
      ar: "موقع مناسب وخدمة رائعة.",
    },
  },
] as const;

export const rooms = [
  {
    id: "standard",
    image: "/hotel-images/photo-2.jpg",
  },
  {
    id: "deluxe",
    image: "/hotel-images/photo-3.jpg",
  },
  {
    id: "suite",
    image: "/hotel-images/photo-4.jpg",
  },
] as const;

export const galleryImages = hotelImages;

export const heroImage = {
  src: PRIMARY_IMAGE,
  fallback: PRIMARY_IMAGE,
};
