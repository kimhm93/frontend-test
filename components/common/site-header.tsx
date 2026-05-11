import { WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = ["구성", "컴포넌트", "문서"];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <WandSparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          fontend-templete
        </a>

        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {navItems.map((item) => (
            <a key={item} href="/" className="transition-colors hover:text-foreground">
              {item}
            </a>
          ))}
        </nav>

        <Button variant="outline" size="sm">
          템플릿 생성
        </Button>
      </div>
    </header>
  );
}
