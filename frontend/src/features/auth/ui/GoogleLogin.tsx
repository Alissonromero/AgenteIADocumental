import { useEffect, useRef, useState } from "react";
import { Button } from "@/shared/components/Button/Button.tsx";

interface IdentityClient {
  initialize(options: {
    client_id: string;
    nonce: string;
    callback: (response: { credential: string }) => void;
  }): void;
  renderButton(element: HTMLElement, options: Record<string, string>): void;
}

function identityClient() {
  return (
    window as Window & { google?: { accounts?: { id?: IdentityClient } } }
  ).google?.accounts?.id;
}

let pending: Promise<IdentityClient> | undefined;

function loadClient() {
  const ready = identityClient();
  if (ready) return Promise.resolve(ready);
  if (!pending) {
    pending = new Promise<IdentityClient>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      const timer = window.setTimeout(fail, 10000);
      function fail() {
        window.clearTimeout(timer);
        script.remove();
        pending = undefined;
        reject(new Error("Google no disponible"));
      }
      script.onerror = fail;
      script.onload = () => {
        const client = identityClient();
        if (!client) return fail();
        window.clearTimeout(timer);
        resolve(client);
      };
      document.head.append(script);
    });
  }
  return pending;
}

export function GoogleLogin({
  clientId,
  onLogin,
}: {
  clientId: string;
  onLogin: (
    token: string,
    options: { nonce: string; redirectUri: string },
  ) => Promise<boolean>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    let active = true;
    let submitted = false;
    loadClient()
      .then((client) => {
        if (!active) return;
        const nonce = crypto.randomUUID();
        client.initialize({
          client_id: clientId,
          nonce,
          callback: ({ credential }) => {
            if (!active || submitted || !credential) return;
            submitted = true;
            void onLogin(credential, {
              nonce,
              redirectUri: window.location.origin + "/login",
            }).then((ok) => {
              if (active && !ok) setAttempt((value) => value + 1);
            });
          },
        });
        client.renderButton(target, {
          type: "standard",
          text: "signin_with",
          locale: "es",
          size: "large",
        });
        setState("ready");
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => {
      active = false;
      target.replaceChildren();
    };
  }, [attempt, clientId, onLogin]);

  return (
    <div className="login-oidc-note">
      <div ref={container} />
      {state === "loading" && <span role="status">Cargando Google…</span>}
      {state === "error" && (
        <>
          <span role="status">
            Google no está disponible. Puedes usar tu contraseña.
          </span>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setState("loading");
              setAttempt((value) => value + 1);
            }}
          >
            Reintentar con Google
          </Button>
        </>
      )}
    </div>
  );
}
