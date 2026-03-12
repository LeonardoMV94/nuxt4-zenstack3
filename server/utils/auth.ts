import { betterAuth } from "better-auth";
import { zenstackAdapter } from "@zenstackhq/better-auth";
import { organization } from "better-auth/plugins"
import { authDB } from "./db";


export const auth = betterAuth({
    database: zenstackAdapter(authDB, {
        provider: 'postgresql'
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [
        organization()
    ]
})