// Builds the Microsoft Store package into dist-store/, without PWABuilder. Windows only.
//
//   node scripts/build-store-package.mjs 1.0.0
//
// The package holds no web content: only icons and a manifest that has Microsoft Edge open the website
// as an installed app. The manifest copies what PWABuilder's closed-source pwa_builder.exe writes.
// See docs/microsoft-store.md.
import { createCanvas } from "@napi-rs/canvas"
import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { drawIcon } from "./app-icon.mjs"

// From Partner Center, Product management > Product identity. They have to match exactly.
const APP_NAME = "Paperwork: PDF Reader and Editor"
const PACKAGE_ID = "TeerakitChantrakul.PaperworkPDFReaderandEditor"
const PUBLISHER_ID = "CN=9D5EE858-6587-40CE-AF2A-DDD6C89F9EDA"
const PUBLISHER_NAME = "Teerakit Chantrakul"
/** The site's start page, which is also the web app manifest's `id`. */
const URL = "https://paperwork.tools/"

const [version = ""] = process.argv.slice(2)
// The Store keeps the fourth number for itself and doesn't accept versions that start with 0.
if (!/^[1-9]\d*\.\d+\.\d+$/.test(version)) throw new Error("Pass a version such as 1.0.0.")
const fullVersion = `${version}.0`

const kits = "C:/Program Files (x86)/Windows Kits/10/bin"
const sdk = (existsSync(kits) ? readdirSync(kits) : [])
  .filter((name) => existsSync(join(kits, name, "x64/makeappx.exe")) && existsSync(join(kits, name, "x64/makepri.exe")))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .at(-1)
if (!sdk) throw new Error("Install the Windows SDK first.")
function run(tool, ...args) {
  const { status, stdout, stderr } = spawnSync(join(kits, sdk, "x64", tool), args, { encoding: "utf8" })
  if (status !== 0) throw new Error(`${tool} failed:
${stdout}${stderr}`)
}

/** Edge's ID for an installed site: the manifest `id` hashed twice, with hex digits written as a to p. */
function edgeAppId(manifestId) {
  const sha256 = (data) => createHash("sha256").update(data).digest()
  const hex = sha256(sha256(manifestId)).toString("hex").slice(0, 32)
  return hex.replace(/./g, (digit) => String.fromCharCode(97 + parseInt(digit, 16)))
}

const out = resolve(import.meta.dirname, "../dist-store")
const app = join(out, "package")
rmSync(out, { recursive: true, force: true })
mkdirSync(join(app, "Images"), { recursive: true })

/** Draws the app icon centered on a transparent image; `fill` is its share of the height. */
function writeImage(name, width, height, fill) {
  const canvas = createCanvas(width, height)
  const ctx = canvas.getContext("2d")
  const size = Math.round(height * fill)
  ctx.translate(Math.round((width - size) / 2), Math.round((height - size) / 2))
  drawIcon(ctx, size, { fullBleed: false })
  writeFileSync(join(app, "Images", `${name}.png`), canvas.toBuffer("image/png"))
}

for (const scale of [100, 125, 150, 200, 400]) {
  for (const [name, width, height, fill] of [
    ["Square44x44Logo", 44, 44, 1],
    ["StoreLogo", 50, 50, 1],
    ["SmallTile", 71, 71, 0.7],
    ["Square150x150Logo", 150, 150, 0.5],
    ["Wide310x150Logo", 310, 150, 0.5],
    ["LargeTile", 310, 310, 0.5],
  ]) {
    const px = (size) => Math.round((size * scale) / 100)
    writeImage(`${name}.scale-${scale}`, px(width), px(height), fill)
  }
}
// Taskbar, Start and File Explorer. Without the unplated ones, Windows puts a colored square behind the icon.
for (const size of [16, 20, 24, 30, 32, 36, 40, 44, 48, 60, 64, 72, 80, 96, 256]) {
  for (const form of ["", "_altform-unplated", "_altform-lightunplated"]) {
    writeImage(`Square44x44Logo.targetsize-${size}${form}`, size, size, 1)
  }
}

const parameters = [
  `--app-id=${edgeAppId(URL)}`,
  "--ip-edge-aumid=Microsoft.MicrosoftEdge.Stable_8wekyb3d8bbwe!MSEDGE",
  `--app-fallback-url=${URL}`,
  "--display-mode=standalone",
  "--windows-store-app",
].join(" ")

// The last extension's Id is the package ID, cut to the 39 characters it may have.
writeFileSync(
  join(app, "AppxManifest.xml"),
  `<?xml version="1.0" encoding="utf-8"?>
<Package
  xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
  xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
  xmlns:uap3="http://schemas.microsoft.com/appx/manifest/uap/windows10/3"
  xmlns:uap10="http://schemas.microsoft.com/appx/manifest/uap/windows10/10"
  xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
  IgnorableNamespaces="uap uap3 uap10 rescap">
  <Identity Name="${PACKAGE_ID}" Publisher="${PUBLISHER_ID}" Version="${fullVersion}" ProcessorArchitecture="neutral" />
  <Properties>
    <DisplayName>${APP_NAME}</DisplayName>
    <PublisherDisplayName>${PUBLISHER_NAME}</PublisherDisplayName>
    <Logo>Images\\StoreLogo.png</Logo>
  </Properties>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.26100.0" />
    <uap10:HostRuntimeDependency Name="Microsoft.MicrosoftEdge.Stable" Publisher="CN=Microsoft Corporation, O=Microsoft Corporation, L=Redmond, S=Washington, C=US" MinVersion="1.0.0.0" />
  </Dependencies>
  <Resources>
    <Resource Language="en-US" />
  </Resources>
  <Applications>
    <Application Id="App" uap10:HostId="PWA" uap10:Parameters="${parameters}">
      <uap:VisualElements DisplayName="${APP_NAME}" Description="${APP_NAME}" BackgroundColor="transparent" Square150x150Logo="Images\\Square150x150Logo.png" Square44x44Logo="Images\\Square44x44Logo.png">
        <uap:DefaultTile Square71x71Logo="Images\\SmallTile.png" Wide310x150Logo="Images\\Wide310x150Logo.png" Square310x310Logo="Images\\LargeTile.png">
          <uap:ShowNameOnTiles>
            <uap:ShowOn Tile="square150x150Logo" />
            <uap:ShowOn Tile="wide310x150Logo" />
            <uap:ShowOn Tile="square310x310Logo" />
          </uap:ShowNameOnTiles>
        </uap:DefaultTile>
      </uap:VisualElements>
      <Extensions>
        <uap:Extension Category="windows.fileTypeAssociation" uap10:HostId="PWA" uap10:Parameters="${parameters}">
          <uap:FileTypeAssociation Name=".pdf">
            <uap:SupportedFileTypes>
              <uap:FileType>.pdf</uap:FileType>
            </uap:SupportedFileTypes>
          </uap:FileTypeAssociation>
        </uap:Extension>
        <uap3:Extension Category="windows.appExtension">
          <uap3:AppExtension Name="microsoft.store.edgePWA" Id="MicrosoftEdge" DisplayName="Microsoft Edge" Description="Microsoft Edge" PublicFolder="Public" />
        </uap3:Extension>
        <uap3:Extension Category="windows.appExtension">
          <uap3:AppExtension Name="com.ms.webapp.internals.4" Id="${PACKAGE_ID.slice(0, 39)}" PublicFolder="Public" DisplayName="Edge External WebApp Internals" Description="parameters?${parameters};profile-directory?Default;start-url?${URL}" />
        </uap3:Extension>
      </Extensions>
    </Application>
  </Applications>
  <Capabilities>
    <rescap:Capability Name="runFullTrust" />
  </Capabilities>
</Package>
`
)

// Index the icons in one resources.pri, not one per screen scale.
const config = join(out, "priconfig.xml")
run("makepri.exe", "createconfig", "/cf", config, "/dq", "en-US", "/pv", "10.0.0", "/o")
writeFileSync(config, readFileSync(config, "utf8").replace(/<autoResourcePackage qualifier="Scale"\s*\/>/, ""))
run("makepri.exe", "new", "/pr", app, "/cf", config, "/of", join(app, "resources.pri"), "/o")

const bundled = join(out, "bundled")
mkdirSync(bundled)
run("makeappx.exe", "pack", "/o", "/d", app, "/p", join(bundled, "Paperwork.msix"))
const bundle = join(out, `Paperwork-${version}.msixbundle`)
run("makeappx.exe", "bundle", "/o", "/bv", fullVersion, "/d", bundled, "/p", bundle)
console.log(`Upload to Partner Center: ${bundle}`)
