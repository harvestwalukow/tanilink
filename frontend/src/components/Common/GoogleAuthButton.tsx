import { Loader2 } from "lucide-react"
import { useState } from "react"

import useAuth from "@/hooks/useAuth"

export const GOOGLE_OAUTH_STATE_KEY = "tanilink:google-oauth-state"

function GoogleLogo() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38z"
      />
    </svg>
  )
}

function buildGoogleAuthUrl(clientId: string) {
  const state = crypto.randomUUID()
  sessionStorage.setItem(GOOGLE_OAUTH_STATE_KEY, state)

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${window.location.origin}/login`,
    response_type: "id_token",
    response_mode: "fragment",
    scope: "openid email profile",
    state,
    nonce: state,
    prompt: "select_account",
  })

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
}

export function GoogleAuthButton() {
  const { googleLoginMutation } = useAuth()
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
  const [googleAuthUrl] = useState(() =>
    googleClientId ? buildGoogleAuthUrl(googleClientId) : null,
  )

  if (!googleClientId || !googleAuthUrl) {
    return (
      <button
        type="button"
        disabled
        title="Set VITE_GOOGLE_CLIENT_ID untuk mengaktifkan Google OAuth."
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#d8ccb7] bg-[#fffaf2] px-4 text-sm font-medium text-[#8d8478]"
      >
        <GoogleLogo />
        Lanjutkan dengan Google
      </button>
    )
  }

  return (
    <a
      href={googleAuthUrl}
      aria-disabled={googleLoginMutation.isPending}
      onClick={(event) => {
        if (googleLoginMutation.isPending) {
          event.preventDefault()
        }
      }}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#d8ccb7] bg-white px-5 text-sm font-medium text-[#17352b] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:bg-[#fffaf2]"
    >
      {googleLoginMutation.isPending ? (
        <Loader2 className="h-5 w-5 animate-spin text-[#17352b]" />
      ) : (
        <>
          <GoogleLogo />
          Lanjutkan dengan Google
        </>
      )}
    </a>
  )
}
