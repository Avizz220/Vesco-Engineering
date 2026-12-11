export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-5">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-ink/10 border-t-gold" />
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">Loading</p>
      </div>
    </div>
  )
}
