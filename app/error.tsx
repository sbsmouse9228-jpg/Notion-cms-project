"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="size-10 text-destructive" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">오류가 발생했습니다</h2>
          <p className="text-muted-foreground">
            페이지를 불러오는 중 문제가 생겼습니다.
          </p>
        </div>
        <button
          onClick={reset}
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          다시 시도
        </button>
      </div>
    </div>
  )
}
