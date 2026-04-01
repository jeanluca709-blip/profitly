"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Dark-first by default. The plumbing is ready for a wider theme system as the product grows.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Button variant={theme === "dark" ? "default" : "secondary"} onClick={() => setTheme("dark")}>
          <MoonStar className="h-4 w-4" />
          Dark
        </Button>
        <Button variant={theme === "light" ? "default" : "secondary"} onClick={() => setTheme("light")}>
          <SunMedium className="h-4 w-4" />
          Light
        </Button>
      </CardContent>
    </Card>
  );
}
