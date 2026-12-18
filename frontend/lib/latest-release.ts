const repository = "mitulkhemani2005/BharatDocs"
const releasesUrl = `https://github.com/${repository}/releases`

export type WindowsRelease = {
  installerUrl: string
  notesUrl: string
}

function releaseDetails(version: string): WindowsRelease {
  const installerUrl = `${releasesUrl}/download/v${version}/BharatDocs-Setup-${version}.exe`
  return {
    installerUrl,
    notesUrl: `${releasesUrl}/tag/v${version}`,
  }
}

// The last confirmed public installer remains available if GitHub is temporarily unavailable.
const knownRelease = releaseDetails("2.0.1")

export async function getLatestWindowsRelease(): Promise<WindowsRelease> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return knownRelease

    const release = await response.json()
    const match = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name)
    if (!match || !Array.isArray(release.assets)) return knownRelease

    const version = match[1]
    const installerName = `BharatDocs-Setup-${version}.exe`
    const assets: { name: string; size: number }[] = release.assets
    const installer = assets.find(asset => asset.name === installerName && asset.size > 0)
    if (!installer) return knownRelease

    return releaseDetails(version)
  } catch {
    return knownRelease
  }
}
