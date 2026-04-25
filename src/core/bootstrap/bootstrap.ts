import { initPWA } from '@/shared/lib/pwa';
import { eventBus } from '@/core/events/EventBus';
import { logger } from '@/core/logging/logger';
import { setupDiseaseModule } from '@/modules/disease/infrastructure/di/setup';

export function bootstrap() {
  if (typeof window === 'undefined') return;

  // Initialize PWA
  initPWA();

  // Setup modules
  setupDiseaseModule();

  // Global error handler
  window.addEventListener('unhandledrejection', (event) => {
    logger.error('Unhandled promise rejection', event.reason);
    eventBus.emit('toast:show', {
      message: 'خطایی رخ داده است',
      type: 'error',
    });
  });

  // Global error handler
  window.addEventListener('error', (event) => {
    logger.error('Global error', event.error);
  });

  if (process.env.NODE_ENV === 'development') {
    logger.info('🚀 Application bootstrapped');
  }
}
