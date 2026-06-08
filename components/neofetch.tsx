import { profile } from '@/lib/projects'

// Arch Linux ASCII logo
const archLogo = `                   -\`
                  .o+\`
                 \`ooo/
                \`+oooo:
               \`+oooooo:
               -+oooooo+:
             \`/:-:++oooo+:
            \`/++++/+++++++:
           \`/++++++++++++++:
          \`/+++ooooooooooooo/\`
         ./ooosssso++osssssso+\`
        .oossssso-\`\`\`\`/ossssss+\`
       -osssssso.      :ssssssso.
      :osssssss/        osssso+++.
     /ossssssss/        +ssssooo/-
   \`/ossssso+/:-        -:/+osssso+-
  \`+sso+:-\`                 \`.-/+oso:
 \`++:.                           \`-/+/
 .\`                                 \`/`

const info: { label: string; value: string }[] = [
  { label: 'OS', value: 'Arch Linux x86_64' },
  { label: 'Host', value: 'Z890M GAMING X' },
  { label: 'Kernel', value: 'Linux 7.0.11-arch1-1' },
  { label: 'Uptime', value: '59 mins' },
  { label: 'Packages', value: '102 (flatpak), 1448 (pacman)' },
  { label: 'Shell', value: 'bash 5.3.12' },
  { label: 'Display', value: '1920x1200 @ 100 Hz [External]' },
  { label: 'DE', value: 'KDE Plasma 6.6.5' },
  { label: 'WM', value: 'KWin (Wayland)' },
  { label: 'WM Theme', value: 'BlackGlass' },
  { label: 'Theme', value: 'Breeze (Monochrome) [Qt], Breeze-Dark [GTK]' },
  { label: 'Icons', value: 'Papirus-Dark' },
  { label: 'Font', value: 'Noto Sans (10pt)' },
  { label: 'Cursor', value: 'WhiteSur (24px)' },
  { label: 'Terminal', value: 'alacritty 0.17.0' },
  { label: 'CPU', value: 'Intel Core Ultra 7 265K (20) @ 4.60 GHz' },
  { label: 'GPU 1', value: 'AMD Radeon RX 7700 XT [Discrete]' },
  { label: 'GPU 2', value: 'Intel Graphics @ 2.00 GHz [Integrated]' },
  { label: 'Memory', value: '10.33 GiB / 30.81 GiB (34%)' },
  { label: 'Swap', value: '0 B / 22.86 GiB (0%)' },
  { label: 'Disk (/)', value: '329.02 GiB / 930.02 GiB (35%) - ext4' },
  { label: 'Locale', value: 'en_US.UTF-8' },
]

export function Neofetch() {
  return (
    <section
      aria-label="System information"
      className="mt-12 border border-border bg-card"
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-3 py-2">
        <span className="text-xs text-muted-foreground">
          {profile.handle}@archlinux: ~
        </span>
      </div>

      <div className="p-4 sm:p-6">
        <p className="mb-4 text-xs text-muted-foreground">
          <span className="text-primary">$</span> neofetch
        </p>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          <pre
            aria-hidden="true"
            className="overflow-x-auto text-[0.5rem] leading-[1.1] text-foreground sm:text-[0.6rem]"
          >
            {archLogo}
          </pre>

          <div className="min-w-0 flex-1 text-xs sm:text-sm">
            <p className="text-foreground">
              <span className="font-bold text-primary">{profile.name}</span>
              <span className="text-muted-foreground">@</span>
              <span className="font-bold text-primary">archlinux</span>
            </p>
            <p className="text-muted-foreground">{'-----------------'}</p>
            <ul className="space-y-1">
              {info.map((row) => (
                <li key={row.label} className="flex gap-2">
                  <span className="w-24 shrink-0 font-bold text-primary">{row.label}</span>
                  <span className="text-pretty text-foreground">{row.value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex gap-1" aria-hidden="true">
              {['bg-secondary', 'bg-muted-foreground', 'bg-foreground', 'bg-primary', 'bg-accent', 'bg-card', 'bg-border'].map(
                (c, i) => (
                  <span key={i} className={`size-4 ${c}`} />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
