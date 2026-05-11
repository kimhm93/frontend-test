import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind 클래스 충돌을 정리해 shadcn/ui 컴포넌트 확장을 안정적으로 만듭니다.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
