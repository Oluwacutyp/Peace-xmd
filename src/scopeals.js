// One scope context for the whole process: engine runs each command
// inside scopeAls.run(scope); event/ledger writers read the store so
// async handlers stamp the world they acted in, never whichever
// command wrote db._worldId last.
import { AsyncLocalStorage } from 'node:async_hooks';
export const scopeAls = new AsyncLocalStorage();
export const currentScopeId = () => scopeAls.getStore() || '';
