import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { MeetingTypesService } from './features/meetings/services/meeting-types-service';
import { SkillService } from './features/skills/services/skill-service';
import { AchievementService } from './features/achievements/services/achievement-service';
import { SettingsService } from './features/settings/services/settings-service';
import { UserInfoService } from './features/user/services/user-info-service';


export const appConfig: ApplicationConfig = {
  providers: [

    provideAppInitializer(() => {
      const meetingTypesService = inject(MeetingTypesService);
      const skillService = inject(SkillService);
      const achievementsService = inject(AchievementService);
      const settingsService = inject(SettingsService);
      const userInfoLoaderService = inject(UserInfoService);

      meetingTypesService.loadMeetingTypes();
      skillService.loadSkills();
      achievementsService.loadAchievements();
      settingsService.loadSettings();
      userInfoLoaderService.loadUserData();

    }),

    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
