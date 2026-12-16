// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createAuthPlugin } from "@better-auth-ui/core"
import {
  usernamePlugin as coreUsernamePlugin,
  type UsernamePluginOptions
} from "@better-auth-ui/core/plugins"

import { SignInUsername } from "@/components/auth/username/sign-in-username"
import { UsernameField } from "@/components/auth/username/username-field"

export const usernamePlugin = createAuthPlugin(
  coreUsernamePlugin.id,
  (options: UsernamePluginOptions = {}) => {
    const core = coreUsernamePlugin(options)

    return {
      ...core,
      additionalFields: core.additionalFields?.map((field) =>
        field.name === "username"
          ? {
              ...field,
              render: UsernameField
            }
          : field
      ),
      views: {
        auth: { signIn: SignInUsername }
      }
    }
  }
)
