import {
  ArrowDownToLine, ArrowRight, Check, ChevronDown, FileScan, Files, Focus, Languages,
  LockKeyhole, Monitor, ScanText, ShieldCheck, Type,
} from "lucide-react"
import type { WindowsRelease } from "@/lib/latest-release"
import { InvoiceComparison, MarketingScroll, ProductFilm } from "./marketing-media"
import styles from "./marketing-home.module.css"

const repository = "https://github.com/mitulkhemani2005/BharatDocs"

function DownloadButton({ release, className = "" }: { release: WindowsRelease; className?: string }) {
  return (
    <a href={release.installerUrl} className={`${styles.downloadButton} ${className}`}>
      <ArrowDownToLine size={20} strokeWidth={2} /> Download for Windows
    </a>
  )
}

const workflow = [
  { icon: Files, title: "Choose a PDF", detail: "Open an invoice or document from your PC." },
  { icon: Focus, title: "Mark your fields", detail: "Select the names and addresses to convert, then save the configuration." },
  { icon: Languages, title: "Translate and save", detail: "Preview the Hindi result, download it and print or share when ready." },
]

const features = [
  { icon: LockKeyhole, title: "Works offline.", detail: "The translation model and OCR are bundled with the Windows app. Your documents are processed on your own PC.", color: "navy" },
  { icon: ScanText, title: "Even scanned PDFs.", detail: "When a selected field has no selectable text, offline OCR reads the image for you.", color: "sand" },
  { icon: Type, title: "Beautifully readable Hindi.", detail: "Noto Sans Devanagari renders clear Hindi and automatically fits text within the selected area.", color: "ice" },
]

const questions = [
  { question: "What is BharatDocs?", answer: "BharatDocs is a Windows desktop app that converts selected English names, addresses and other configured PDF fields into Hindi. It preserves the document layout and lets you save reusable configurations." },
  { question: "Do I need an internet connection?", answer: "You need an internet connection to download the installer. After installation, the bundled translation model, OCR engine and font work offline on your computer." },
  { question: "Does it work with scanned invoices?", answer: "Yes. BharatDocs extracts existing PDF text first and uses offline OCR for selected image areas if needed. Recognition quality depends on the clarity of the scan." },
  { question: "Which PDF files can I use?", answer: "BharatDocs supports unencrypted PDFs up to 20 MB and 200 pages. You can reuse saved field selections across the pages of a document. Review all converted fields before using the output." },
  { question: "How do I install or update BharatDocs?", answer: "Download the current Windows x64 setup file, run it, and follow the installation prompts. The installer contains the required components; you do not need Python, Node.js or a separate OCR installation." },
  { question: "Where are my documents stored?", answer: "The installed app keeps original and converted files in the Input and Output folders under Documents/BharatDocs on your Windows computer. See the Privacy Notice for more details." },
]

export default function MarketingHome({ release }: { release: WindowsRelease }) {
  return (
    <MarketingScroll>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <a className={styles.brand} href="/" aria-label="BharatDocs home">
            <img src="/brand-mark.svg" alt="" width={35} height={35} />
            <span>BharatDocs</span>
          </a>
          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#workflow">How it works</a>
            <a href="#faq">FAQ</a>
          </div>
          <a href={release.installerUrl} className={styles.navDownload}>Download <ArrowDownToLine size={16} /></a>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroIntro}>
            <h1 id="hero-heading">Your documents.<br />Now in <span>Hindi.</span></h1>
            <p>Bring English PDF fields into clear, readable Hindi. Keep your original document layout and work entirely offline.</p>
            <div className={styles.heroActions}>
              <DownloadButton release={release} />
            </div>
            <p className={styles.releaseMeta}>Windows 10 &amp; 11 · 64-bit</p>
          </div>
          <div className={styles.heroVisual} data-reveal="zoom"><ProductFilm /></div>
          <div className={styles.heroFacts} data-reveal="rise">
            <div><ShieldCheck /> <span>100% offline conversion</span></div>
            <div><FileScan /> <span>PDF &amp; scanned document support</span></div>
            <div><Languages /> <span>Clear Devanagari output</span></div>
          </div>
        </section>

        <section id="features" className={styles.section} aria-labelledby="features-title">
          <div className={styles.sectionHeading} data-reveal="rise">
            <div className={styles.eyebrow}>THE DIFFERENCE</div>
            <h2 id="features-title">A new language.<br />The same document.</h2>
            <p>Choose the information you want to translate while keeping the rest of your PDF in place.</p>
          </div>
          <div className={styles.demoGrid} data-reveal="zoom">
            <div className={styles.demoCopy}>
              <div className={styles.languageTile}>
                <span>Aa</span><ArrowRight size={25} /><span lang="hi">अ</span>
              </div>
              <h3>English in.<br />Hindi out.</h3>
              <p>Designed for everyday Indian invoicing, with precise conversion of names, addresses and other selected fields.</p>
              <ul className={styles.checkList}>
                <li><Check /> Select individual fields</li>
                <li><Check /> Preserve tables, totals and layout</li>
                <li><Check /> Reuse the same configuration across pages</li>
              </ul>
              <a className={styles.textLink} href="#workflow">See how it works <ArrowRight size={17} /></a>
            </div>
            <InvoiceComparison />
          </div>

          <div className={styles.featureGrid}>
            {features.map(({ icon: Icon, title, detail, color }) => (
              <article className={`${styles.featureCard} ${styles[color as "navy" | "sand" | "ice"]}`} key={title} data-reveal="rise">
                <div className={styles.featureIcon}><Icon size={30} strokeWidth={1.5} /></div>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className={`${styles.section} ${styles.workflowSection}`} aria-labelledby="workflow-title">
          <div className={styles.sectionHeading} data-reveal="rise">
            <div className={styles.eyebrow}>SIMPLE BY DESIGN</div>
            <h2 id="workflow-title">From PDF to Hindi<br />in three steps.</h2>
          </div>
          <div className={styles.workflowPreview} data-reveal="zoom">
            <div className={styles.workflowIntro}>
              <h3>Make a layout once.<br />Use it again and again.</h3>
              <p>Save your selected areas, adjust Hindi font sizes and apply the same layout to matching documents.</p>
            </div>
            <div className={styles.editorWindow}>
              <img src="/marketing/configuration-editor.webp" alt="BharatDocs configuration editor with two invoice fields selected for conversion" width={1917} height={945} loading="lazy" />
            </div>
          </div>
          <div className={styles.steps}>
            {workflow.map(({ icon: Icon, title, detail }, index) => (
              <article className={styles.step} key={title} data-reveal="rise">
                <div className={styles.stepIcon}><Icon size={26} strokeWidth={1.7} /><span>{index + 1}</span></div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className={styles.downloadSection} aria-labelledby="download-title">
          <div className={styles.downloadInner} data-reveal="zoom">
            <div className={styles.downloadLogo}><img src="/brand-mark.svg" width={82} height={82} alt="" /></div>
            <div className={styles.eyebrow}>READY FOR WINDOWS</div>
            <h2 id="download-title">Make Hindi part of your<br />everyday workflow.</h2>
            <p>Download BharatDocs and start converting documents on your own computer.</p>
            <DownloadButton release={release} className={styles.lightButton} />
            <div className={styles.downloadMeta}><Monitor size={17} /> Windows 10/11 (64-bit)</div>
            <div className={styles.releaseLinks}>
              <a href={release.notesUrl} target="_blank" rel="noreferrer">Release notes <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>

        <section id="faq" className={`${styles.section} ${styles.faqSection}`} aria-labelledby="faq-title">
          <div className={styles.faqIntro} data-reveal="rise">
            <div className={styles.eyebrow}>GOOD TO KNOW</div>
            <h2 id="faq-title">Frequently asked<br />questions.</h2>
            <p>Need a hand? <a href={`${repository}/issues`} target="_blank" rel="noreferrer">Get support <ArrowRight size={15} /></a></p>
          </div>
          <div className={styles.faqItems} data-reveal="rise">
            {questions.map(({ question, answer }) => (
              <details key={question} className={styles.faqItem}>
                <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <a className={styles.brand} href="/" aria-label="BharatDocs home"><img src="/brand-mark.svg" alt="" width={35} height={35} /><span>BharatDocs</span></a>
          <nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#download">Download</a><a href={`${repository}/issues`} target="_blank" rel="noreferrer">Support</a></nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} BharatDocs. All rights reserved.</span>
          <nav aria-label="Legal"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href={repository} target="_blank" rel="noreferrer">GitHub</a></nav>
        </div>
      </footer>
    </MarketingScroll>
  )
}
