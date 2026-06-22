import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 한국어 기준 분당 500자
export function calcReadingTime(markdown: string): number {
  const chars = markdown.replace(/\s+/g, "").length
  return Math.max(1, Math.round(chars / 500))
}
