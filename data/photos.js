// Photos of Ramniwas Saharan; alt text describes only what each picture shows.
// Shared by the homepage, the About page and the image sitemap.
const photo = (file, width, height, alt) => ({src: `/images/ramniwas/ramniwas-saharan-${file}.webp`, width, height, alt});

export const portrait = {src: '/ramniwas-saharan.jpg', width: 900, height: 1087, alt: 'Portrait of Ramniwas Saharan, software developer'};

export const photos = [
  photo('working-laptop', 1200, 900, 'Ramniwas Saharan working on a MacBook at an office desk, with app wireframes on a glass whiteboard behind him'),
  photo('developer-office', 1200, 1015, 'Ramniwas Saharan, software developer, sitting at his desk beside a window'),
  photo('client-meeting', 1200, 724, 'Ramniwas Saharan seated at the head of a conference table'),
  photo('office-library', 1200, 900, 'Ramniwas Saharan in a brown jacket, seated in front of a bookshelf'),
  photo('rooftop', 1200, 676, 'Ramniwas Saharan on a rooftop terrace at sunset'),
  photo('portrait', 1200, 1053, 'Portrait of Ramniwas Saharan in a navy blazer'),
];

// The homepage is the page Google shows for the name, so these photos sit there with a visible caption.
export const homePhotos = [
  {...photos[1], caption: 'Ramniwas Saharan, software and app developer'},
  {...photos[5], caption: 'Ramniwas Saharan, Sardarshahar, Rajasthan'},
  {...photos[2], caption: 'Ramniwas Saharan in a meeting room'},
];
