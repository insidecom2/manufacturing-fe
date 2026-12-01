import { useLogin } from "@/hooks/use-login";
import { Input } from "@/components/ui/input";
import { Button } from "@base-ui/react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M24 2 44 13.2v21.6L24 46 4 34.8V13.2L24 2Z"
        fill="url(#brand-gradient)"
      />
      <path d="m24 9 13.5 7.6v14.8L24 39l-13.5-7.6V16.6L24 9Z" fill="white" />
      <path d="m24 14 9 5.1v9.8L24 34l-9-5.1v-9.8l9-5.1Z" fill="#6027F5" />
      <path
        d="m10.5 16.6 13.5 7.7 13.5-7.7M24 24.3V39"
        stroke="white"
        strokeWidth="2.5"
      />
      <defs>
        <linearGradient
          id="brand-gradient"
          x1="4"
          y1="2"
          x2="44"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#813BFF" />
          <stop offset="1" stopColor="#4D1BE8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    loginMutation.mutate(
      {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      },
      { onSuccess: () => router.replace("/dashboard") },
    );
  }

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f0ff] px-4 py-8 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-44 size-[28rem] rounded-full bg-white/80 blur-3xl" />
        <div className="absolute -bottom-52 -left-24 size-[34rem] rounded-full bg-[#ded2ff]/80 blur-3xl" />
        <div className="absolute -right-40 top-12 size-[30rem] rounded-full bg-white/50 blur-3xl" />
      </div>

      <section className="relative isolate w-full max-w-[426px] overflow-hidden rounded-[22px] border border-white/80 bg-white/90 px-7 pb-8 pt-9 shadow-[0_20px_60px_rgba(76,45,158,0.13)] backdrop-blur-sm sm:min-h-[814px] sm:px-[30px] sm:pt-[52px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[112px]"
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 426 112"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 22C63 2 108 108 202 83 286 61 337-8 426 8v104H0V22Z"
              fill="#F0EAFF"
            />
            <path
              d="M0 42c76-25 112 80 205 57 85-21 147-85 221-69v82H0V42Z"
              fill="url(#wave-gradient)"
            />
            <defs>
              <linearGradient
                id="wave-gradient"
                x1="213"
                y1="13"
                x2="213"
                y2="112"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#E4D9FF" stopOpacity=".72" />
                <stop offset="1" stopColor="#F4F0FF" stopOpacity=".92" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 mx-auto flex w-fit items-center gap-3">
          <BrandMark className="size-11" />
          <span className="text-[23px] font-bold tracking-[-0.055em] text-[#111322]">
            MANUFACTURING
          </span>
        </div>

        <header className="relative z-10 mt-8 text-center sm:mt-[35px]">
          <h1 className="text-[34px] font-bold leading-tight tracking-[-0.045em] text-[#10111a]">
            Sign In
          </h1>
          <p className="mt-2 text-[15px] leading-6 text-[#4c5875]">
            Welcome back! Please sign in to your account.
          </p>
        </header>

        <form
          className="relative z-10 mt-8 w-full space-y-[19px] sm:mt-[35px]"
          onSubmit={handleSubmit}
        >
          <div className="w-full space-y-2">
            <label
              htmlFor="email"
              className="text-[14px] font-semibold text-[#171925]"
            >
              Email
            </label>
            <div className="relative w-full">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-[14px] top-1/2 size-[19px] -translate-y-1/2 text-[#53617e]"
              />
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                className="h-[44px] w-full rounded-[10px] border-[#d9deea] bg-white pl-[44px] text-[14px] text-[#293653] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:text-[#586581] focus-visible:border-[#7540ff] focus-visible:ring-[#7540ff]/20"
              />
            </div>
          </div>

          <div className="w-full space-y-2">
            <label
              htmlFor="password"
              className="text-[14px] font-semibold text-[#171925]"
            >
              Password
            </label>
            <div className="relative w-full">
              <LockKeyhole
                aria-hidden="true"
                className="pointer-events-none absolute left-[14px] top-1/2 size-[19px] -translate-y-1/2 text-[#53617e]"
              />
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                minLength={8}
                className="h-[44px] w-full rounded-[10px] border-[#d9deea] bg-white pl-[44px] pr-12 text-[14px] tracking-[0.12em] text-[#293653] shadow-[0_1px_2px_rgba(16,24,40,0.03)] placeholder:tracking-normal placeholder:text-[#586581] focus-visible:border-[#7540ff] focus-visible:ring-[#7540ff]/20"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-[#53617e] transition-colors hover:bg-[#f3f1fa] hover:text-[#4f20e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40"
              >
                {showPassword ? (
                  <EyeOff className="size-[19px]" />
                ) : (
                  <Eye className="size-[19px]" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-0.5">
            <label className="flex min-h-8 cursor-pointer items-center gap-2.5 text-[14px] font-medium text-[#25293a]">
              <input
                type="checkbox"
                name="remember"
                className="size-[17px] cursor-pointer rounded-[4px] border-[#b8c1d2] accent-[#6429f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40"
              />
              Remember me
            </label>
          </div>

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="h-[47px] w-full rounded-[10px] bg-gradient-to-r from-[#6628f5] to-[#5420e8] text-[15px] font-semibold text-white shadow-[0_5px_12px_rgba(93,38,238,0.18)] hover:from-[#5c20e9] hover:to-[#4918d8]"
          >
            {loginMutation.isPending ? <>Signing in...</> : "Sign In"}
          </Button>

          {loginMutation.isError ? (
            <p role="alert" className="-mt-2 text-center text-sm text-red-600">
              {loginMutation.error.message}
            </p>
          ) : null}
          {loginMutation.isSuccess ? (
            <p
              role="status"
              className="-mt-2 text-center text-sm text-green-700"
            >
              Signed in successfully.
            </p>
          ) : null}
        </form>
      </section>
    </main>
  );
};
