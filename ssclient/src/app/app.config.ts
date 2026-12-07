import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { MeetingTypesService } from './features/meetings/services/meeting-types-service';

export const appConfig: ApplicationConfig = {
  providers: [

    provideAppInitializer(() => {
      const meetingTypesService = inject(MeetingTypesService);
      meetingTypesService.loadMeetingTypes();
    }),

    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
