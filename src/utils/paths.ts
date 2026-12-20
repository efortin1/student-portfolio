export const path = (part = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${part.replace(/^\//, '')}`;
