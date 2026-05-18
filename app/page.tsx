export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 py-24 text-neutral-100">
      <div className="w-full max-w-xl space-y-8">
        {/* Wordmark */}
        <div>
          <span className="text-sm font-medium tracking-widest text-neutral-500 uppercase">
            PathOwl
          </span>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-50 sm:text-5xl">
            PathOwl Demo
          </h1>
          <p className="text-lg leading-relaxed text-neutral-400">
            The interactive demo of PathOwl&apos;s agentic adjuster is
            launching August 10, 2026.
          </p>
          <p className="text-lg leading-relaxed text-neutral-400">
            Return then to see it in action, or email{" "}
            <a
              href="mailto:will@pathowl.io"
              className="text-neutral-300 underline underline-offset-4 transition-colors hover:text-neutral-100"
            >
              will@pathowl.io
            </a>{" "}
            to be notified.
          </p>
        </div>
      </div>
    </main>
  );
}
