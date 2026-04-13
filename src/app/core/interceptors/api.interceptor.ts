import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith(environment.apiBaseUrl)) {
    req = req.clone({
      setHeaders: { 'Content-Type': 'application/json' }
    });
  }
  return next(req);
};
