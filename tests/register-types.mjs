import { registerHooks } from 'node:module';
registerHooks({ resolve(specifier, context, nextResolve) {
  if (specifier === './dates' && context.parentURL?.endsWith('/lib/storage.ts')) {
    return nextResolve('./dates.ts', context);
  }
  return nextResolve(specifier, context);
} });
