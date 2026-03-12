import { createEventHandler } from '@zenstackhq/server/nuxt'
import { RPCApiHandler } from '@zenstackhq/server/api'
import { schema } from '~~/zenstack/schema'
import { authDB } from '~~/server/utils/db'
import { auth } from '#server/utils/auth'

export default createEventHandler({
    apiHandler: new RPCApiHandler({ schema }),
    // getClient retorna el cliente con o sin usuario autenticado.
    // Aquí ajusta la obtención de la sesión según tu solución de auth.
    getClient: async (event) => {
        // Si usas better-auth u otro sistema, extrae el usuario de la sesión aquí
        // y usa client.$setAuth({ id: user.id }) para aplicar access policies.
        // Por ahora retorna el cliente sin restricciones (útil durante desarrollo).
        const session = await auth.api.getSession(event)
        return authDB.$setAuth({ id: session?.user?.id })
    },
})