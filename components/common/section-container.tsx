import { cn } from "@/lib/utils";

type SectionContainerProps = {
  children: React.ReactNode;
  className?: string;
};

// 페이지 섹션의 최대 폭과 좌우 여백을 한 곳에서 통제합니다.
export function SectionContainer({ children, className }: SectionContainerProps) {
  return <div className={cn("container", className)}>{children}</div>;
}
