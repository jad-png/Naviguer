export const environment = {
  production: false,
  api: {
    baseUrl: 'http://localhost:3000',
    endpoints: {
      users: '/users',
      favorites: '/favoritesOffers',
      applications: '/applications'
    }
  },
  museApiUrl: 'https://www.themuse.com/api/public/jobs'
} as const;
