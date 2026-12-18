"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import { ArrowLeftRight } from "lucide-react"
import styles from "./marketing-home.module.css"

const media = "/marketing/"

export function MarketingScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const elements = Array.from(root.current.querySelectorAll<HTMLElement>("[data-reveal]"))
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        element.dataset.revealState = "visible"
        observer.unobserve(element)
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" })

    for (const element of elements) {
      const bounds = element.getBoundingClientRect()
      if (bounds.top < window.innerHeight && bounds.bottom > 0) continue
      element.dataset.revealState = "pending"
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of elements) delete element.dataset.revealState
    }
  }, [])

  return <div ref={root} className={styles.site}>{children}</div>
}

export function ProductFilm() {
  return (
    <figure className={styles.film} id="film">
      <video
        id="bharatdocs-film"
        poster={`${media}film-poster.webp`}
        preload="auto"
        autoPlay
        muted
        loop
        playsInline
        controls
        aria-label="BharatDocs product film, 28 seconds. Shows invoice conversion, reusable configurations and the offline Windows app."
        width={1280}
        height={720}
      >
        <source src={`${media}bharatdocs-film.webm`} type="video/webm" />
        <source src={`${media}bharatdocs-film.mp4`} type="video/mp4" />
        Your browser does not support video playback. <a href={`${media}bharatdocs-film.mp4`}>Download the film</a>.
      </video>
    </figure>
  )
}

export function InvoiceComparison() {
  const [converted, setConverted] = useState(true)

  return (
    <div className={styles.comparison}>
      <div className={styles.comparisonBar}>
        <div className={styles.segmented} aria-label="Invoice preview">
          <button type="button" aria-pressed={!converted} onClick={() => setConverted(false)}>English</button>
          <button type="button" aria-pressed={converted} onClick={() => setConverted(true)}>Hindi</button>
        </div>
        <span className={styles.comparisonLabel}><ArrowLeftRight size={15} /> {converted ? "Converted PDF" : "Original PDF"}</span>
      </div>
      <div className={styles.invoicePaper}>
        <img
          src={`${media}invoice-${converted ? "after" : "before"}.webp`}
          alt={converted ? "Invoice with customer name and address in Hindi, with the original table and totals preserved" : "Original invoice with the customer name and address in English"}
          width={787}
          height={577}
          loading="lazy"
        />
        <div className={`${styles.invoiceHighlight} ${converted ? styles.highlightHindi : ""}`} aria-hidden="true" />
      </div>
      <div className={styles.comparisonCaption} aria-live="polite">
        <span className={styles.captionDot} />
        {converted ? "Customer name and address converted to Hindi" : "Customer name and address in the original PDF"}
      </div>
    </div>
  )
}
