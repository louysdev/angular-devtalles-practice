import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // HashStrategy, es una tecnica para pasar cada ruta por un hash (#), o el root para que el servidor no la interprete como una ruta
    // Esto no es SEO friendly
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy,
    },
  ],

};
