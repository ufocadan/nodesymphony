"use client"

import { Button } from "@/components/ui/button"
import { Check, Clipboard } from "lucide-react"
import { useState } from "react"

export function CodeBlock({ code, lang = 'javascript' }: { code: string, lang?: string }) {
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="relative font-code bg-muted/50 p-4 rounded-md border text-sm my-4">
            <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-7 w-7"
                onClick={handleCopy}
            >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
            </Button>
            <pre><code className={`language-${lang}`}>{code}</code></pre>
        </div>
    )
}
