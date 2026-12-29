const apiOrigin = document.querySelector<HTMLMetaElement>('meta[name="api-origin"]')?.content
  || 'http://localhost:3000';

export const environment = {
  production: true,
  apiUrl: apiOrigin + '/api/sensors'
};
