import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { provideQuerySettingsContext } from '@zenstackhq/tanstack-query/vue'
import { experimental_createQueryPersister } from '@tanstack/query-persist-client-core'
import { get, set, del } from 'idb-keyval'

export default defineNuxtPlugin(async (nuxtApp) => {
  // 1. Configuramos el Persister experimental de TanStack v5
  // Esto envuelve IndexedDB en un formato que QueryClient entiende
  const persister = experimental_createQueryPersister({
    storage: {
      getItem: (key) => get(key),
      setItem: (key, value) => set(key, value),
      removeItem: (key) => del(key),
    },
    maxAge: 1000 * 60 * 60 * 24 * 7, // 1 semana máximo de caché
  })

  // 2. Configuramos el QueryClient
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 1000 * 60 * 60 * 24, // 24 horas
        staleTime: 1000 * 60 * 5, 
        networkMode: 'offlineFirst', // Tolerante a fallos de red
        // Le inyectamos el persister genérico a TODAS las consultas
        persister: process.client ? persister.persisterFn : undefined,
      },
      mutations: {
        networkMode: 'offlineFirst', 
      }
    },
  })

  // 3. Re-hidratamos de ser necesario antes de que la app se muestre
  if (process.client) {
    await queryClient.resumePausedMutations()
  }

  // 4. Inicializamos Vue Query
  nuxtApp.vueApp.use(VueQueryPlugin, { queryClient })
  // 4. Inyectamos la config de ZenStack
  provideQuerySettingsContext({
    endpoint: '/api/model',
    fetch: (url, options) => {
      // Tu config de fetch...
      return $fetch(url, options as any)
    }
  })
})