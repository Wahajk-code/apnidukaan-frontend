"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";
import { useAuth } from "@/hooks/use-auth";
import { ApiClientError } from "@/lib/api/http-error";

const AuthShell = ({
  title,
  description,
  submitLabel,
  footerLabel,
  footerHref,
  footerLinkLabel,
  sellerToggle,
  error,
  isSubmitting,
  onSubmit,
  children
}: {
  title: string;
  description: string;
  submitLabel: string;
  footerLabel: string;
  footerHref: string;
  footerLinkLabel: string;
  sellerToggle?: React.ReactNode;
  error?: string | null;
  isSubmitting?: boolean;
  onSubmit: () => void;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-screen overflow-hidden bg-[#f5f6f9] text-[#2c2f31]">
    <section className="relative hidden items-center justify-center overflow-hidden bg-[#eff1f4] p-16 lg:flex lg:w-1/2">
      <div className="absolute left-[-10%] top-[-10%] h-96 w-96 rounded-full bg-[#584db2]/10 blur-3xl" />
      <div className="absolute bottom-[-5%] right-[-5%] h-[30rem] w-[30rem] rounded-full bg-[#dbc9ff]/20 blur-3xl" />
      <div className="relative z-10 w-full max-w-lg space-y-12">
        <div className="flex items-center gap-3">
          <Image
            alt="Apnidukaan logo"
            className="h-12 w-12 object-contain"
            height={48}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXnn6zdcLMUQoJ9uQVEQF8SQOlJRqoOixqnGnRpZexOa9h4MZaiRCmoXCwe0lFjwwqyMDjcIQEpW5-iHQHoGUg9vQRd8-MAMQ_aFrW9QHlC52SSmHhzbZ48s0DTpUiYs2_tKeUSdu_Wvma_xNc9pkUDTVYruK0QeUXfjbAzyY6QV6w5aqsuElOUmYT0fvP5hTPqpY_k1IfwtSLFLPZCQ9_DHm1TzI9u_5f3X65TInynHB7NrSrGpdKjKsgIukZiMKU5dhbfhph0200"
            width={48}
          />
          <span className="text-3xl font-extrabold tracking-tight text-[#584db2]">Apnidukaan</span>
        </div>
        <div className="space-y-6">
          <h1 className="text-6xl font-extrabold leading-[1.1] tracking-tight text-[#2c2f31]">
            The <span className="italic text-[#584db2]">Ethereal</span> <br /> Marketplace.
          </h1>
          <p className="max-w-md text-xl leading-relaxed text-[#595c5e]">
            Join the curated space where style meets utility. Discover unique finds from your local campus community.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-8">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <AppIcon className="mb-3 h-8 w-8 text-[#584db2]" name="verified_user" />
            <h3 className="mb-1 text-lg font-bold">Secure</h3>
            <p className="text-sm text-[#595c5e]">Verified campus-only community access.</p>
          </div>
          <div className="translate-y-6 rounded-lg bg-[#9e93fe]/30 p-6 backdrop-blur-sm">
            <AppIcon className="mb-3 h-8 w-8 text-[#584db2]" name="local_mall" />
            <h3 className="mb-1 text-lg font-bold">Direct</h3>
            <p className="text-sm text-[#595c5e]">Seamless peer-to-peer transactions.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="flex w-full items-center justify-center bg-white p-6 md:p-12 lg:w-1/2 lg:p-24">
      <div className="w-full max-w-md space-y-10">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
          <p className="text-[#595c5e]">{description}</p>
        </div>
        <div className="space-y-6">
          {children}
          {sellerToggle}
          {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] py-4 text-lg font-bold text-[#f5f0ff] shadow-xl shadow-[#584db2]/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            disabled={isSubmitting}
            onClick={onSubmit}
            type="button"
          >
            {isSubmitting ? "Please wait…" : submitLabel}
            <AppIcon name="arrow_forward" />
          </button>
        </div>
        <div className="space-y-6 pt-4 text-center">
          <p className="text-[#595c5e]">
            {footerLabel}{" "}
            <Link className="font-bold text-[#584db2] underline decoration-2 underline-offset-4" href={footerHref}>
              {footerLinkLabel}
            </Link>
          </p>
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-[#abadb0]/20" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#75777a]">Or join with</span>
            <div className="h-px flex-1 bg-[#abadb0]/20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 rounded-lg border border-[#abadb0]/20 py-3 font-medium transition-colors hover:bg-[#eff1f4]" type="button">
              <Image
                alt="Google"
                className="h-5 w-5"
                height={20}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAti9VisjZjs6n2i7GK5RZZU-NemYlLzdd1Ni1zWc8n05KGutxC6PrKNr_98wG0KaNFCu_loLjRaIEfKGzfKfT2tsyld5yRQinF_0nHybec1aCp-GBStqBslCy9CUOIDVk8LGemIrWTZPZ7Rzxt_tbSDW5zSn1xwZTEiTuOXDBLyQ2ztBY_dpRJYhwVx2-KVrrcLib07_yV8nD2DqZPlAIoDxLtYTNMrtWYXFQowbfdo5KvhvWy_3LhVXPgWd3ym8UiZVAaFCcpDL3"
                width={20}
              />
              Google
            </button>
            <button className="flex items-center justify-center gap-3 rounded-lg border border-[#abadb0]/20 py-3 font-medium transition-colors hover:bg-[#eff1f4]" type="button">
              <Image
                alt="LinkedIn"
                className="h-5 w-5"
                height={20}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHfxk3FOvmCD6Xk8LxXNBXwEVpSVaQo-8ONwB8o6fE1EcA0-w0o0BlpCCQQ5eVwocST4ePE8BnUUA24po1ECwUCGC4-26ycPxFiPV_I8MBbxxfvpPojvpf1OZvaJgl2XQ58V1ttoAc5VzL78ofEJ31sdN-uIIlV1bNA601G8wCRoXjv6mTOOOHBStyojwuHfPXClBPhw4y62hEZwocYkJdcIKSx69xjH0iBZePGlka2JZVe8FxZ7FBzziR-a_MBAdfYl9NBYXZBjv8"
                width={20}
              />
              LinkedIn
            </button>
          </div>
          <p className="text-[10px] uppercase tracking-widest leading-loose text-[#75777a]">
            By continuing, you agree to Apnidukaan&apos;s <br />
            <a className="underline" href="#">
              Terms of Service
            </a>{" "}
            &amp;{" "}
            <a className="underline" href="#">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const LoginForm = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setError(null);
    setIsSubmitting(true);
    void login({ email, password })
      .catch((err: unknown) => {
        setError(err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.");
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <AuthShell
      description="Welcome back! Please enter your details."
      error={error}
      footerHref={APP_ROUTES.register}
      footerLabel="Need a new account?"
      footerLinkLabel="Create one"
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit}
      submitLabel="Get Started"
      title="Welcome Back"
    >
      <div className="space-y-2">
        <label className="ml-1 text-sm font-semibold tracking-wide text-[#595c5e]" htmlFor="login-email">
          Campus Email
        </label>
        <div className="group relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a] transition-colors group-focus-within:text-[#584db2]">
            <AppIcon name="alternate_email" />
          </span>
          <input
            className="w-full rounded-lg bg-[#dadde1]/40 py-4 pl-12 pr-4 outline-none transition-all placeholder:text-[#abadb0] focus:bg-[#eff1f4] focus:ring-2 focus:ring-[#584db2]/20"
            id="login-email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@campus.edu"
            value={email}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="ml-1 text-sm font-semibold tracking-wide text-[#595c5e]" htmlFor="login-password">
          Password
        </label>
        <div className="group relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a] transition-colors group-focus-within:text-[#584db2]">
            <AppIcon name="lock" />
          </span>
          <input
            className="w-full rounded-lg bg-[#dadde1]/40 py-4 pl-12 pr-4 outline-none transition-all placeholder:text-[#abadb0] focus:bg-[#eff1f4] focus:ring-2 focus:ring-[#584db2]/20"
            id="login-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            type="password"
            value={password}
          />
        </div>
      </div>
    </AuthShell>
  );
};

export const RegisterForm = () => {
  const { register } = useAuth();
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setError(null);
    setIsSubmitting(true);
    void register({ name, email, password, role })
      .catch((err: unknown) => {
        setError(err instanceof ApiClientError ? err.message : "Something went wrong. Please try again.");
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <AuthShell
      description="Welcome back! Please enter your details."
      error={error}
      footerHref={APP_ROUTES.login}
      footerLabel="Already have an account?"
      footerLinkLabel="Log in"
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit}
      sellerToggle={
        <div className="flex items-center justify-between rounded-lg border border-[#abadb0]/10 bg-[#eff1f4] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#584db2]/10 p-2">
              <AppIcon className="text-[#584db2]" name="storefront" />
            </div>
            <div>
              <p className="text-sm font-bold">Become a Seller</p>
              <p className="text-xs text-[#595c5e]">List items and manage store</p>
            </div>
          </div>
          <button
            aria-pressed={role === "seller"}
            className={`inline-flex h-6 w-12 items-center rounded-full p-1 transition ${role === "seller" ? "bg-[#584db2]" : "bg-[#dadde1]"}`}
            onClick={() => setRole((current) => (current === "seller" ? "buyer" : "seller"))}
            type="button"
          >
            <span className={`h-5 w-5 rounded-full bg-white transition ${role === "seller" ? "translate-x-6" : "translate-x-0"}`} />
          </button>
        </div>
      }
      submitLabel="Get Started"
      title="Create Account"
    >
      <div className="space-y-2">
        <label className="ml-1 text-sm font-semibold tracking-wide text-[#595c5e]" htmlFor="register-name">
          Full Name
        </label>
        <div className="group relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a] transition-colors group-focus-within:text-[#584db2]">
            <AppIcon name="person" />
          </span>
          <input
            className="w-full rounded-lg bg-[#dadde1]/40 py-4 pl-12 pr-4 outline-none transition-all placeholder:text-[#abadb0] focus:bg-[#eff1f4] focus:ring-2 focus:ring-[#584db2]/20"
            id="register-name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            value={name}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="ml-1 text-sm font-semibold tracking-wide text-[#595c5e]" htmlFor="register-email">
          Campus Email
        </label>
        <div className="group relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a] transition-colors group-focus-within:text-[#584db2]">
            <AppIcon name="alternate_email" />
          </span>
          <input
            className="w-full rounded-lg bg-[#dadde1]/40 py-4 pl-12 pr-4 outline-none transition-all placeholder:text-[#abadb0] focus:bg-[#eff1f4] focus:ring-2 focus:ring-[#584db2]/20"
            id="register-email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@campus.edu"
            value={email}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="ml-1 text-sm font-semibold tracking-wide text-[#595c5e]" htmlFor="register-password">
          Password
        </label>
        <div className="group relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a] transition-colors group-focus-within:text-[#584db2]">
            <AppIcon name="lock" />
          </span>
          <input
            className="w-full rounded-lg bg-[#dadde1]/40 py-4 pl-12 pr-4 outline-none transition-all placeholder:text-[#abadb0] focus:bg-[#eff1f4] focus:ring-2 focus:ring-[#584db2]/20"
            id="register-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            type="password"
            value={password}
          />
        </div>
      </div>
    </AuthShell>
  );
};
