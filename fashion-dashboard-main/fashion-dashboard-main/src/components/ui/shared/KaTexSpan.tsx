'use client'
import renderMathInElement from 'katex/contrib/auto-render/auto-render'
import 'katex/dist/katex.min.css'
import { LegacyRef, useEffect, useRef } from 'react'

export default function KatexSpan({ text, ...delegated }:any) {
  const katexTextRef = useRef<LegacyRef<HTMLDivElement> | undefined>()
  useEffect(() => {
    if (katexTextRef.current) {
      renderMathInElement(katexTextRef.current, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
      })
    }
  }, [text])

  return (
    <div ref={katexTextRef} {...delegated}>
      {text}
    </div>
  )
}
