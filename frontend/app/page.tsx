import BharatDocsApp from "@/components/bharat-docs-app"
import MarketingHome from "@/components/marketing-home"
import { getLatestWindowsRelease } from "@/lib/latest-release"

export default async function Home() {
  if (process.env.NEXT_PUBLIC_DESKTOP_APP === "1") {
    return <BharatDocsApp />
  }

  return <MarketingHome release={await getLatestWindowsRelease()} />
}
