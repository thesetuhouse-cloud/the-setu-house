import { hydrateRoot } from 'react-dom/client';
import { page } from './pages';

const path = location.pathname.replace(/\/+$/, '') || '/';
const service = new URLSearchParams(location.search).get('service') ?? undefined;
page(path, service).then(({tree}) => hydrateRoot(document.getElementById('site')!, tree));
