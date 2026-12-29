import React, { useMemo } from 'react'
import { cn, stripHtml, containsHtml } from '../../lib/utils'

interface RichLabelProps {
  /** Raw label string, potentially containing HTML tags or HTML entities */
  html?: string | null
  /** Fallback node or string if label is empty or purely whitespace */
  fallback?: React.ReactNode
  /** Maximum lines before truncating with an ellipsis */
  clamp?: 1 | 2 | 3 | 'none'
  /** Additional wrapper class names */
  className?: string
  /** Underlying tag type (defaults to 'span') */
  as?: 'span' | 'div' | 'h3' | 'p'
  /** Optional custom title override for tooltip */
  title?: string
}

/** Elements prohibited for security or layout integrity */
const DISALLOWED_TAGS = new Set([
  'script', 'style', 'iframe', 'frame', 'object', 'embed', 'applet',
  'form', 'input', 'button', 'select', 'textarea', 'svg', 'canvas',
  'link', 'meta', 'img', 'image'
])

const IMAGE_PLACEHOLDER_SPAN = '<span class="inline-flex items-center text-[10px] font-mono font-medium text-muted-foreground/90 bg-muted/70 px-1 py-0.2 rounded border border-border/50 select-none align-baseline mx-0.5" title="Gambar tidak dirender di daftar">[Image..]</span>'

/** Attributes prohibited (event handlers, javascript: links) */
const DISALLOWED_ATTR_PREFIX = /^on/i

/**
 * Sanitizes and normalizes HTML for clean display in component list labels:
 * 1. Replaces images (<img>, <image>, Markdown images) with [Image..] text placeholder.
 * 2. Strips dangerous elements and inline script handlers.
 * 3. Normalizes block elements to prevent oversized margins/gaps.
 * 4. Removes destructive inline styles (e.g. fixed positions, huge font sizes).
 */
function sanitizeAndCleanHtml(rawHtml: string): string {
  // Replace markdown images first
  const preprocessed = rawHtml.replace(/!\[[^\]]*\]\([^)]*\)/g, IMAGE_PLACEHOLDER_SPAN)

  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return preprocessed.replace(/<(img|image)\b[^>]*\/?>/gi, IMAGE_PLACEHOLDER_SPAN)
  }

  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(preprocessed, 'text/html')
    const body = doc.body

    // Replace all img/image tags with [Image..] placeholder so images are never rendered
    const images = body.querySelectorAll('img, image')
    images.forEach(img => {
      const placeholder = doc.createElement('span')
      placeholder.className = 'inline-flex items-center text-[10px] font-mono font-medium text-muted-foreground/90 bg-muted/70 px-1 py-0.2 rounded border border-border/50 select-none align-baseline mx-0.5'
      placeholder.setAttribute('title', 'Gambar tidak dirender di daftar')
      placeholder.textContent = '[Image..]'
      img.replaceWith(placeholder)
    })

    // Remove forbidden tags
    const toRemove: Element[] = []
    const allElements = body.querySelectorAll('*')
    allElements.forEach(el => {
      const tagName = el.tagName.toLowerCase()
      if (DISALLOWED_TAGS.has(tagName)) {
        toRemove.push(el)
      } else {
        // Remove dangerous attributes
        const attrs = Array.from(el.attributes)
        for (const attr of attrs) {
          if (DISALLOWED_ATTR_PREFIX.test(attr.name) || attr.value.trim().toLowerCase().startsWith('javascript:')) {
            el.removeAttribute(attr.name)
          }
        }

        // Clean intrusive inline styles that could blow up card layout
        const style = el.getAttribute('style')
        if (style) {
          const cleanedStyle = style
            .replace(/font-size\s*:[^;]+;?/gi, '')
            .replace(/line-height\s*:[^;]+;?/gi, '')
            .replace(/position\s*:[^;]+;?/gi, '')
            .replace(/margin[^:]*:[^;]+;?/gi, '')
            .replace(/padding[^:]*:[^;]+;?/gi, '')
            .replace(/height\s*:[^;]+;?/gi, '')
            .replace(/width\s*:[^;]+;?/gi, '')
            .trim()

          if (cleanedStyle) {
            el.setAttribute('style', cleanedStyle)
          } else {
            el.removeAttribute('style')
          }
        }
      }
    })

    toRemove.forEach(el => el.remove())
    return body.innerHTML
  } catch {
    return preprocessed.replace(/<(img|image)\b[^>]*\/?>/gi, IMAGE_PLACEHOLDER_SPAN)
  }
}

/**
 * Cleanly renders a component label:
 * - If the label contains HTML, safely renders it as formatted HTML (inline-normalized).
 * - Truncates if it exceeds the specified clamp limit.
 * - Shows full label text in hover tooltip (`title`).
 * - Falls back to a placeholder if empty.
 */
export const RichLabel = React.memo(function RichLabel({
  html,
  fallback,
  clamp = 2,
  className,
  as: Tag = 'span',
  title: customTitle,
}: RichLabelProps) {
  const plainText = useMemo(() => stripHtml(html || ''), [html])
  const hasHtml = useMemo(() => containsHtml(html || ''), [html])

  const sanitizedHtml = useMemo(() => {
    if (!html || !hasHtml) return ''
    return sanitizeAndCleanHtml(html)
  }, [html, hasHtml])

  // If label text is completely empty, show fallback
  if (!plainText) {
    if (fallback !== undefined) {
      return <Tag className={cn("inline-block", className)}>{fallback}</Tag>
    }
    return null
  }

  const tooltipTitle = customTitle ?? plainText

  const clampClass =
    clamp === 1
      ? 'line-clamp-1'
      : clamp === 2
      ? 'line-clamp-2'
      : clamp === 3
      ? 'line-clamp-3'
      : ''

  // If there are no HTML tags, render clean plain text with truncation
  if (!hasHtml) {
    return (
      <Tag
        title={tooltipTitle}
        className={cn(
          "break-words inline-block max-w-full",
          clampClass,
          className
        )}
      >
        {plainText}
      </Tag>
    )
  }

  // Render sanitized HTML with child normalization so paragraphs/headers don't add huge gaps
  return (
    <Tag
      title={tooltipTitle}
      className={cn(
        "break-words max-w-full inline-block",
        // Normalize inner elements: remove default margins/paddings, treat block tags inline, inherit font/color
        "**:m-0 **:p-0 **:text-inherit **:font-inherit **:leading-inherit [&_p]:inline [&_div]:inline [&_h1]:inline [&_h2]:inline [&_h3]:inline [&_h4]:inline [&_h5]:inline [&_h6]:inline [&_ul]:inline [&_ol]:inline [&_li]:inline",
        clampClass,
        className
      )}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  )
})
