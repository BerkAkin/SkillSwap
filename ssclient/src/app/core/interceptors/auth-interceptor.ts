import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const xsrfCookie = document.cookie
    .split('; ')
    .find(cookie => cookie.startsWith('XSRF-TOKEN='));

  const xsrfToken = xsrfCookie
    ? decodeURIComponent(xsrfCookie.substring('XSRF-TOKEN='.length))
    : null;

  const headers: Record<string, string> = {};

  if (
    xsrfToken &&
    ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)
  ) {
    headers['X-XSRF-TOKEN'] = xsrfToken;
  }

  const clonedRequest = req.clone({
    withCredentials: true,
    setHeaders: headers
  });

  return next(clonedRequest);
};