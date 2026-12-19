// Sample content only. Replace with the client's real details when they are provided.
export const SITE = {
  brand: 'Gayatri',
  tagline: 'Relationship Coaching',
  contact: {
    email: 'evolvewithgayatri@gmail.com',
    phone: '+91 96651 66206',
    whatsapp: '919665166206',
    upiId: 'gayatricpatil@okicici',
    upiName: 'Gayatri Relationship Coaching',
    address: 'Kolhapur, Maharashtra, India',
    hours: 'Mon to Sat, 10:00 AM to 6:00 PM',
  },
  social: {
    instagram: 'https://www.instagram.com/evolvewithgayatri/',
    facebook: 'https://www.facebook.com/evolvewithgayatri/',
    youtube: 'https://www.youtube.com/@relationshipcoachgayatri',
  },
  images: {
    hero: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80',
    heroSmall: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    portrait: '/gayatri.jpeg',
    about: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80',
    cta: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=80',
  },
};

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
] as const;

export const LANG_STORAGE_KEY = 'gc.lang';
export const ADMIN_STORAGE_KEY = 'gc.admin';
