export const environment = {
  production: true,
  api: {
    baseUrl: 'http://localhost:3000',
    endpoints: {
      users: '/users',
      favorites: '/favoritesOffers',
      applications: '/applications'
    }
  },
  adzunaApi: {
    baseUrl: 'https://api.adzuna.com/v1/api/jobs/fr/search/1',
    appId: '4e2f2a7a',
    appKey: '4c7e1c8a0b8f8e8f8e8f8e8f8e8f8e8f'
  },
  museApiUrl: 'https://www.themuse.com/api/public/jobs'
} as const;
