import { Suspense } from "react"
import { connection } from "next/server"
import { cacheLife, cacheTag } from "next/cache"
import { Skeleton } from "@/components/ui/skeleton"
import { LayersIcon } from "lucide-react"

async function CachedRemoteBlock() {
  "use cache: remote"
  cacheTag("ppr-cached")
  cacheLife("minutes")

  const generatedAt = new Date().toISOString()

  return (
    <div className="rounded-lg border bg-card p-6 space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Cached Block (&quot;use cache: remote&quot;)</h2>
        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
          Redis Shared
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        This block is cached in Redis with <code className="font-mono">cacheLife(&quot;minutes&quot;)</code> and shared across all pods.
      </p>
      <p className="font-mono text-sm">Generated at: {generatedAt}</p>
    </div>
  )
}

async function DynamicRequestBlock() {
  await connection()

  const requestTime = new Date().toISOString()
  const podName = process.env.HOSTNAME ?? "local"

  return (
    <div className="rounded-lg border border-dashed bg-muted/40 p-6 space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Dynamic Block (Suspense / Streaming)</h2>
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">
          Uncached
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        This block uses <code className="font-mono">connection()</code> inside <code className="font-mono">&lt;Suspense&gt;</code> and renders on every request.
      </p>
      <p className="font-mono text-sm">Request time: {requestTime}</p>
      <p className="font-mono text-sm">Pod / Host: {podName}</p>
    </div>
  )
}

export default function PPRDemoPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center gap-3">
        <LayersIcon className="h-7 w-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Partial Prerendering (PPR) Demo
          </h1>
          <p className="text-sm text-muted-foreground">
            Static shell + Redis cached block + dynamic streaming per request.
          </p>
        </div>
      </div>

      <CachedRemoteBlock />

      <Suspense fallback={<Skeleton className="h-36 w-full rounded-lg" />}>
        <DynamicRequestBlock />
      </Suspense>
    </div>
  )
}
