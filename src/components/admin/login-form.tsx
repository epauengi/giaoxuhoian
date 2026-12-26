"use client";

import { useActionState } from "react";
import { AlertCircle } from "lucide-react";
import { AdminField, AdminInput } from "@/components/admin/admin-controls";
import { loginAction, type LoginState } from "@/app/admin/dang-nhap/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form
      action={formAction}
      aria-busy={pending}
      className="admin-panel admin-login-form"
    >
      <div>
        <h1>Đăng nhập quản trị</h1>
        <p className="admin-description text-sm">
          Nhập tài khoản được cấp để tiếp tục công việc.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <AdminField label="Tên đăng nhập" htmlFor="username" required>
          <AdminInput
            id="username"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            maxLength={120}
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? "login-error" : undefined}
          />
        </AdminField>

        <AdminField label="Mật khẩu" htmlFor="password" required>
          <AdminInput
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={200}
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? "login-error" : undefined}
          />
        </AdminField>

        {state.error && (
          <div
            id="login-error"
            role="alert"
            className="admin-alert flex items-start gap-2.5 px-4 py-3 text-sm font-medium"
          >
            <AlertCircle
              aria-hidden="true"
              size={17}
              className="mt-0.5 shrink-0"
            />
            <span>{state.error}</span>
          </div>
        )}

        <button
          type="submit"
          className="admin-btn admin-btn-primary mt-2 w-full"
          disabled={pending}
        >
          {pending ? "Đang đăng nhập…" : "Đăng nhập"}
        </button>

        <p
          aria-live="polite"
          className="min-h-5 text-center font-sans text-xs text-[var(--admin-text-subtle)]"
        >
          {pending ? "Đang xác thực tài khoản…" : ""}
        </p>
      </div>
    </form>
  );
}
