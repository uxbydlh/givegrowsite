const isDev = process.env.ELEVENTY_ENV === 'development';
/*const baseUrl = isDev ? `http://localhost:8080` : `https://www.your-domain.com/`;*/

export default {
    title: 'Your site title',
    description: 'Your site description',
    baseUrl: 'http://localhost:8080',
}