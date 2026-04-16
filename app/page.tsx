export default function VoidClanWebsite() {
  const roster = [
    { name: "SQUAW843", role: "Founding member", stat: "Brings the chaos" },
    { name: "GIRTHQUAKE", role: "Lobby menace", stat: "Sweaty when it counts" },
    { name: "LEMONYDEVIL", role: "Clutch specialist", stat: "Always down to squad up" },
  ];

  const highlights = [
    "Casual sessions with a competitive edge.",
    "Squad-first mindset: fun lobbies, smart comms, no ego.",
    "Built for ranked nights, clips with friends, and last-second clutches.",
  ];

  const clips = [
    {
      title: "Hitting the Targets",
      player: "SQUAW843",
      text: "Precision shots, clean teamwork, and a perfect setup when the marks are called.",
      linkLabel: "Uploaded clip ready for deployment",
      link: "#",
    },
    {
      title: "Clutch Circle Play",
      player: "SQUAW843",
      text: "Late-circle composure, smart positioning, and a clutch finish when the pressure hit hardest.",
      linkLabel: "Watch Xbox clip",
      link: "https://www.xbox.com/play/media/vFHFKANWYF",
    },
    {
      title: "Clip slot open",
      player: "LEMONYDEVIL",
      text: "Ready for the next squad highlight whenever you want to add another clip.",
      linkLabel: "Add next clip later",
      link: "#",
    },
  ];

  const rules = [
    { title: "No toxic comms", text: "Keep it competitive without killing the mood." },
    { title: "Play smart", text: "Ping well, rotate early, and move as a squad." },
    { title: "Have fun", text: "Good vibes matter just as much as the win." },
    { title: "Lock in late game", text: "When the circle closes, everybody dials in." },
  ];

  const requirements = [
    "Be active and easy to squad with",
    "Use comms during Battle Royale / Resurgence runs",
    "Stay chill, especially after bad games",
    "Be ready to lock in during late circles",
    "Respect the squad and keep the vibes solid",
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.22),transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.35),rgba(0,0,0,0.95)),url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.85),rgba(0,0,0,0.35),rgba(0,0,0,0.8))]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="overflow-hidden rounded-3xl border border-violet-500/30 bg-black/70 shadow-xl shadow-violet-950/30 backdrop-blur">
                  <div className="flex h-20 w-28 items-center justify-center bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.22),rgba(0,0,0,0.95)_70%)] text-xl font-black tracking-[0.25em] text-violet-300">
                    VOID
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center rounded-full border border-violet-500/40 bg-black/50 px-4 py-2 text-xs font-semibold tracking-[0.35em] text-violet-300 backdrop-blur">
                    [VOID] CALL OF DUTY CLAN
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.28em] text-zinc-500">Official squad identity</div>
                </div>
              </div>
              <h1 className="text-5xl font-black uppercase tracking-tight text-white drop-shadow-[0_0_18px_rgba(124,58,237,0.35)] sm:text-7xl">
                Casual gamers.
                <span className="block text-violet-400">Sweaty mindset.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
                VOID is built for the squad that likes to joke around, fry lobbies, and turn it up when the match gets serious. Chill energy, clean comms, and clutch plays when it matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#join"
                  className="rounded-2xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:scale-[1.02]"
                >
                  Join the Squad
                </a>
                <a
                  href="#roster"
                  className="rounded-2xl border border-zinc-700 bg-black/40 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur transition hover:border-violet-400 hover:text-violet-300"
                >
                  Meet the Crew
                </a>
                <a
                  href="https://www.twitch.tv/squaw843?sr=a"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-violet-500/30 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-300 backdrop-blur transition hover:scale-[1.02] hover:border-violet-400 hover:text-white"
                >
                  Watch SQUAW843 on Twitch
                </a>
                <a
                  href="https://www.twitch.tv/ztfrand"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-violet-500/30 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-300 backdrop-blur transition hover:scale-[1.02] hover:border-violet-400 hover:text-white"
                >
                  Watch GIRTHQUAKE on Twitch
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-zinc-700 bg-black/60 p-6 shadow-2xl shadow-black/50 backdrop-blur-md">
                <div className="text-sm uppercase tracking-[0.3em] text-zinc-500">Clan Tag</div>
                <div className="mt-4 text-5xl font-black text-violet-400">[VOID]</div>
                <p className="mt-3 text-sm text-zinc-400">A clean tag for players who want chill vibes with just enough menace.</p>
              </div>
              <div className="rounded-3xl border border-zinc-700 bg-black/60 p-6 shadow-2xl shadow-black/50 backdrop-blur-md">
                <div className="text-sm uppercase tracking-[0.3em] text-zinc-500">Vibe</div>
                <div className="mt-4 text-2xl font-bold text-white">Casual • Competitive • Fun</div>
                <p className="mt-3 text-sm text-zinc-400">For gamers who want laughs, dubs, and the occasional ultra-sweat moment.</p>
              </div>
              <div className="rounded-3xl border border-zinc-700 bg-black/60 p-6 shadow-2xl shadow-black/50 backdrop-blur-md sm:col-span-2">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="text-sm uppercase tracking-[0.3em] text-zinc-500">Squad Status</div>
                  <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Online</div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {highlights.map((item) => (
                    <div key={item} className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 text-sm text-zinc-300">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-900 bg-zinc-950/90">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Main Mode</div>
              <div className="mt-2 text-lg font-semibold text-white">Casuals - Battle Royale / Resurgence</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Comms</div>
              <div className="mt-2 text-lg font-semibold text-white">Fun + Useful</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Squad Energy</div>
              <div className="mt-2 text-lg font-semibold text-white">Casual Sweat</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Recruitment</div>
              <div className="mt-2 text-lg font-semibold text-violet-400">Open</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">VOID Identity</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Official clan insignia</h2>
              <p className="mt-4 max-w-xl text-zinc-300">
                A darker emblem and cleaner identity block to make the site feel more like a real Call of Duty clan page.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="flex h-64 w-full max-w-md items-center justify-center rounded-[2rem] border border-violet-500/20 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.25),rgba(0,0,0,0.95)_60%)] shadow-2xl shadow-violet-950/30">
                <div className="text-center">
                  <div className="text-6xl font-black tracking-[0.35em] text-violet-300 drop-shadow-[0_0_20px_rgba(124,58,237,0.45)]">VOID</div>
                  <div className="mt-3 text-sm font-semibold uppercase tracking-[0.6em] text-zinc-400">CLAN</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Operator Profiles</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Activision squad panel</h2>
            </div>
            <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Party Online</div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {roster.map((player) => (
              <div key={player.name + '-operator'} className="rounded-3xl border border-zinc-800 bg-black/60 p-6 shadow-lg shadow-black/30">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-lg font-black text-violet-300">
                      {player.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-lg font-black uppercase tracking-wide text-white">{player.name}</div>
                      <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">[VOID] Operator</div>
                    </div>
                  </div>
                  <div className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">[VOID]</div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Primary Focus</div>
                    <div className="mt-1 text-sm font-medium text-white">Battle Royale / Resurgence</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Squad Status</div>
                    <div className="mt-1 text-sm font-medium text-violet-300">{player.stat}</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Role</div>
                    <div className="mt-1 text-sm font-medium text-white">{player.role}</div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/50 px-4 py-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
                  <span>Status</span>
                  <span className="text-emerald-300">Active Member</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roster" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Roster</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Meet the crew</h2>
          </div>
          <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-400">Open to solid teammates</div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {roster.map((player) => (
            <div key={player.name} className="group rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl shadow-black/40 transition hover:-translate-y-1 hover:border-violet-500/40">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-lg font-bold text-violet-300">
                  {player.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="rounded-full border border-zinc-800 bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">[VOID]</div>
              </div>
              <h3 className="text-2xl font-black uppercase tracking-wide text-white">{player.name}</h3>
              <p className="mt-2 text-sm text-zinc-400">{player.role}</p>
              <div className="mt-6 rounded-2xl border border-zinc-800 bg-black/60 px-4 py-3 text-sm font-medium text-zinc-300">
                {player.stat}
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
                <span className="h-2 w-2 rounded-full bg-violet-400" />
                Active Member
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Squad Clips</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Recent highlight moments</h2>
            </div>
            <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-400">Latest squad energy</div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {clips.map((clip) => (
              <div key={clip.title} className="overflow-hidden rounded-3xl border border-zinc-800 bg-black/50 shadow-xl shadow-black/30">
                <div className="flex h-44 items-end bg-[linear-gradient(135deg,rgba(124,58,237,0.28),rgba(0,0,0,0.92))] p-6">
                  <div>
                    <div className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                      Featured Clip
                    </div>
                    <div className="mt-4 text-2xl font-black uppercase tracking-wide text-white">{clip.title}</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Player</div>
                  <div className="mt-2 text-lg font-semibold text-violet-300">{clip.player}</div>
                  <p className="mt-4 text-sm leading-7 text-zinc-400">{clip.text}</p>
                  <a
                    href={clip.link}
                    target={clip.link === "#" ? undefined : "_blank"}
                    rel={clip.link === "#" ? undefined : "noreferrer"}
                    className="mt-6 block rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-violet-400 hover:text-white"
                  >
                    {clip.linkLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Squad Rules</p>
              <h2 className="mt-2 text-3xl font-bold text-white">The VOID vibe</h2>
            </div>
            <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-400">Casual, but serious late game</div>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {rules.map((rule) => (
              <div key={rule.title} className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                <div className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">{rule.title}</div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Warzone Panel</p>
              <h2 className="mt-2 text-3xl font-bold text-white">Loadout and squad status</h2>
            </div>
            <div className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Battle Royale / Resurgence</div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Primary Loadout</div>
                <div className="mt-3 text-2xl font-bold text-white">Long Range + Aggro Support</div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Balanced for squad play, late-game rotations, and clean follow-up pressure in final circles.</p>
              </div>
              <div className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Comms Style</div>
                <div className="mt-3 text-2xl font-bold text-white">Clear and fast</div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Call plates, mark pushes, and keep the team moving without overtalking.</p>
              </div>
              <div className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Late Game Focus</div>
                <div className="mt-3 text-2xl font-bold text-white">Positioning wins</div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">VOID plays for smart zone control, fast re-challenges, and squad wipes when it matters.</p>
              </div>
              <div className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Session Style</div>
                <div className="mt-3 text-2xl font-bold text-white">Casual sweat</div>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Laugh through the early games, then lock all the way in when the lobby heats up.</p>
              </div>
            </div>
            <div className="rounded-[2rem] border border-zinc-800 bg-black/60 p-6">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Join Requirements</div>
              <div className="mt-4 space-y-4">
                {requirements.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-400" />
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950/90 p-8 shadow-2xl shadow-black/40 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Discord HQ</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Join the VOID Discord</h2>
              <p className="mt-4 max-w-2xl text-zinc-300">
                Squad up for Battle Royale, Resurgence, party nights, and sweaty late-game runs. This is where the team links up, posts clips, and gets the next session going.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-300">LFG Channels</div>
                <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-300">Clip Sharing</div>
                <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-300">Squad Comms</div>
                <div className="rounded-full border border-zinc-800 bg-black/40 px-4 py-2 text-sm text-zinc-300">Warzone Nights</div>
              </div>
            </div>
            <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-black p-6 shadow-xl shadow-violet-950/20">
              <div className="text-sm uppercase tracking-[0.25em] text-zinc-500">Community Access</div>
              <div className="mt-3 text-2xl font-black text-white">VOID Discord</div>
              <p className="mt-3 text-sm text-zinc-400">Link up with the squad and run with the crew.</p>
              <a
                href="https://discord.gg/dupv6Dfpj"
                target="_blank"
                rel="noreferrer"
                className="mt-6 block w-full rounded-2xl bg-violet-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:scale-[1.02]"
              >
                Join Discord
              </a>
              <div className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-zinc-500">Invite link is live</div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-zinc-950 p-8 shadow-2xl shadow-violet-950/20 sm:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Join VOID</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">For players who like winning without killing the vibe.</h2>
          <p className="mt-4 max-w-2xl text-zinc-300">
            You do not need to be a pro. You just need to be fun to play with, down for team games, and ready to turn it up when the lobby gets sweaty. We are here for good comms, better laughs, and clutch moments.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Playstyle</div>
              <div className="mt-2 text-lg font-semibold text-white">Chill but locked in</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Comms</div>
              <div className="mt-2 text-lg font-semibold text-white">Fun and useful</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
              <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Energy</div>
              <div className="mt-2 text-lg font-semibold text-white">Casual sweat</div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-2xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:scale-[1.02]">
              Run With VOID
            </button>
            <button className="rounded-2xl border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-violet-400 hover:text-violet-300">
              Check Our Style
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 VOID Clan — chill vibes, sweaty rounds.
      </footer>
    </div>
  );
}
