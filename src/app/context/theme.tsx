'use client';
import { Theme } from "@radix-ui/themes";

export default function ThemeProvider({ children}: { children: React.ReactNode }) {
    return (
        <Theme>{children}</Theme>
    )
}