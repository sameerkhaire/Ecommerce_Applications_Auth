import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { AacountService } from '../account/aacount.service';
import { inject } from '@angular/core';
import { Observable, switchMap, take } from 'rxjs';

export const myjwtInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const accountService = inject(AacountService);

  return accountService.user$.pipe(
    take(1),
    switchMap(user => {
      if (user) {
        req = req.clone({
          setHeaders: {
            Authorization: `Bearer ${user.jwt}`
          }
        });
      }
      return next(req);
    })
  );
};
