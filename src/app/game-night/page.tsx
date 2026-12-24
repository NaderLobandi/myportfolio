import type { Metadata } from 'next'
import Image from 'next/image'

const TITLE = 'Game Night: party games for iPhone'
const DESCRIPTION =
  "Free party games for friends' gatherings. One person hosts, everyone joins from their own iPhone. Support and privacy policy."
const ICON = '/game-night/game-night-icon.webp'

// Update this whenever the privacy policy text changes.
const EFFECTIVE_DATE = 'December 24, 2026'

// Cloudflare rewrites plain email addresses to "[email protected]" until its
// script runs. These comments switch that off, so the address is always readable.
const SUPPORT_EMAIL_HTML =
  '<!--email_off--><a href="mailto:naderlobandi11@gmail.com" class="font-medium text-orange-700 dark:text-accent underline underline-offset-4 hover:text-fg transition-colors">naderlobandi11@gmail.com</a><!--/email_off-->'

const SCREENSHOTS = [
  { src: '/game-night/game-night-themes.webp', alt: 'Choosing the Persian or American theme in Game Night' },
  { src: '/game-night/game-night-games.webp', alt: 'Game cards including Never have I ever, Would you rather, Charades and Mafia' },
  { src: '/game-night/game-night-trivia.webp', alt: 'The trivia board with categories and points' },
  { src: '/game-night/game-night-buzzer.webp', alt: 'A trivia question with a big red Buzz button' },
]

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/game-night' },
  // Without these, shared links would show the site-wide profile card.
  openGraph: { type: 'website', url: '/game-night', title: TITLE, description: DESCRIPTION, images: [ICON] },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION, images: [ICON] },
}

// No data-reveal on this page: Apple's reviewers must be able to read the
// support and privacy text even if scripts do not run.
export default function GameNightPage() {
  return (
    <main id="main" className="bg-surface pt-16 min-h-screen">
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto grid gap-10 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
          <div className="min-w-0 max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <Image src={ICON} alt="" width={72} height={72} className="rounded-2xl shrink-0" />
              <div>
                <h1 className="display text-3xl md:text-4xl font-bold text-fg">Game Night</h1>
                <p className="text-fg font-medium text-sm leading-snug mt-2">
                  Good friends, one room, and a reason to laugh together.
                </p>
              </div>
            </div>
            <div className="space-y-3 text-fg-muted text-base leading-relaxed mb-6">
              <p>
                Whenever my friends and I got together, we had to come up with creative ways to make our favorite games happen. Then I thought: everyone already has a phone, so if I build a game, I can make this happen. Here you go. Enjoy this free party game.
              </p>
              <p>
                Trivia, Mafia, charades, truth or dare and more. One person hosts, and everyone else joins from their own iPhone with a 4-digit code. Pick the Persian or the American theme and start playing. It&apos;s free, with no sign-up and no ads.
              </p>
              <p>
                Persian and American are just the start. More themes for more regions will come as we get feedback from you.
              </p>
            </div>
            {/* Apple's official badge, unmodified. Link it to the App Store page on release day. */}
            <div className="flex items-center gap-4">
              <Image
                src="/game-night/download-on-the-app-store.svg"
                alt="Download on the App Store"
                width={144}
                height={48}
                unoptimized
                className="h-12 w-auto"
              />
              <p className="text-fg-muted text-sm font-medium">Coming soon</p>
            </div>
          </div>

          {/* Phones: the strip scrolls sideways on its own, never the page. */}
          <div
            role="region"
            aria-label="Screenshots"
            tabIndex={0}
            className="min-w-0 -mx-6 px-6 flex items-start gap-4 overflow-x-auto md:mx-0 md:px-0 xl:gap-3"
          >
            {SCREENSHOTS.map(({ src, alt }) => (
              <Image
                key={src}
                src={src}
                alt={alt}
                width={640}
                height={1392}
                sizes="220px"
                loading="eager"
                className="w-[220px] h-auto shrink-0 rounded-[28px] md:shrink md:min-w-0 xl:w-[168px] xl:rounded-[22px]"
              />
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="py-12 px-6 border-t border-edge-subtle scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="display text-2xl md:text-3xl font-bold text-fg mb-4">Support</h2>
          <p className="max-w-2xl text-fg-muted text-base leading-relaxed">
            For questions or problems, email{' '}
            <span dangerouslySetInnerHTML={{ __html: SUPPORT_EMAIL_HTML }} />.
          </p>
        </div>
      </section>

      <section id="privacy" className="py-12 px-6 border-t border-edge-subtle scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="display text-2xl md:text-3xl font-bold text-fg mb-4">Privacy policy</h2>
          <div className="max-w-2xl space-y-4 text-fg-muted text-base leading-relaxed">
            <p>Effective date: {EFFECTIVE_DATE}</p>
            <p>
              Game Night has no accounts, ads or analytics. We do not track you or sell your data.
            </p>
            <p>
              To run group games, the app sends basic game information to our server: the name you type (a nickname is fine), a random ID for your phone, and your moves in the game, such as your team, answers, votes, drawings and scores. It is used only to run the game. People in your game, and anyone who enters its code, can see game information. The developer can access it to fix problems or delete data. Our server is hosted by Cloudflare, which also receives technical information such as your IP address.
            </p>
            <p>
              Games are deleted automatically 2 days after they are created, or sooner if the creator deletes them. If you choose to send feedback or a report, we receive your message, its topic and your random ID, plus the game, its code and any player you name if you report from inside a game. We use this to fix problems and improve the app, and delete it after 90 days. Deleted data can stay in Cloudflare&apos;s backups for up to 30 more days.
            </p>
            <p>
              To have a game deleted, email us its code, the date and the name you used. Your app settings stay on your device and are removed when you delete the app.
            </p>
            <p>The app contains games for adults and is not directed at children.</p>
            <p>If this policy changes, we will update this page and the date above.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
