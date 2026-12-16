import { useState, type FormEvent } from "react";
import {
  confirmPasswordReset,
  passwordResetRequest,
} from "@/features/auth/api/auth.api.ts";
import { Button } from "@/shared/components/Button/Button.tsx";
import { ApiError } from "@/shared/api/httpClient.ts";

export function PasswordRecovery({
  link,
  available,
  retry,
}: {
  link: URLSearchParams | null;
  available: boolean | undefined;
  retry: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [expired, setExpired] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const password = String(values.get("password") ?? "");
    if (link && password !== values.get("repeat")) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const result = link
        ? await confirmPasswordReset(
            link.get("uid") ?? "",
            link.get("token") ?? "",
            password,
          )
        : await passwordResetRequest(String(values.get("email")).trim());
      form.reset();
      setNotice(result.detail);
    } catch (err) {
      if (err instanceof ApiError && err.status === 429) {
        setError("Demasiados intentos. Espera antes de volver a intentarlo.");
      } else if (
        err instanceof ApiError &&
        err.payload &&
        typeof err.payload === "object" &&
        "detail" in err.payload
      ) {
        setExpired(
          "code" in err.payload && err.payload.code === "INVALID_LINK",
        );
        setError(err.message);
      } else {
        setError(
          "No se pudo completar la solicitud. Revisa los datos e inténtalo de nuevo.",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="login-card" aria-busy={busy} onSubmit={submit}>
      <div className="login-heading">
        <h1>{link ? "Cambiar contraseña" : "Recuperar acceso"}</h1>
        {!notice && !link && (
          <p>
            {available
              ? "Te enviaremos un enlace válido durante 30 minutos."
              : "Solicita al administrador de tu espacio que restablezca tu acceso. No compartas tu contraseña."}
          </p>
        )}
      </div>
      {notice && <p role="status">{notice}</p>}
      {error && (
        <div className="login-error" role="alert">
          {error}
        </div>
      )}
      {expired && (
        <Button type="button" onClick={retry}>
          Solicitar otro enlace
        </Button>
      )}
      {!expired && !notice && (link || available) && (
        <>
          {link ? (
            <>
              <label>
                Nueva contraseña (8 a 128 caracteres)
                <input
                  name="password"
                  type="password"
                  minLength={8}
                  maxLength={128}
                  required
                  autoComplete="new-password"
                />
              </label>
              <label>
                Repite la nueva contraseña
                <input
                  name="repeat"
                  type="password"
                  minLength={8}
                  maxLength={128}
                  required
                  autoComplete="new-password"
                />
              </label>
            </>
          ) : (
            <label>
              Correo electrónico
              <input
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
              />
            </label>
          )}
          <Button
            busy={busy}
            variant="primary"
            className="login-button"
            type="submit"
          >
            {link ? "Guardar contraseña" : "Enviar enlace"}
          </Button>
        </>
      )}
    </form>
  );
}
