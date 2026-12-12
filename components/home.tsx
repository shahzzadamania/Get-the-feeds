"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { agents } from "@/lib/config";
import { Avatar, Button, Chip, Header, Logo } from "./ui";
export function Home() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotion(media.matches);
      if (media.matches) {
        video.current?.pause();
        setPaused(true);
      }
    };
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause();
      else if (!media.matches && video.current?.dataset.paused !== "true")
        video.current?.play().catch(() => {});
    });
    if (video.current) observer.observe(video.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <>
      <Header home />
      <main className="home">
        <section className="hero">
          <div>
            <Chip>For restaurants and cafés</Chip>
            <h1>
              Know what works on Instagram and TikTok.
              <br />
              <span>Post your version this week.</span>
            </h1>
            <p>
              Four AI agents study the videos winning in your sector, write the
              scripts, direct the shots and plan your week. You approve every
              video before it goes anywhere.
            </p>
            <div className="actions">
              <Link className="button primary" href="/start">
                Try the preview <span aria-hidden="true">→</span>
              </Link>
              <Link className="text-link" href="/approve?state=partly-decided">
                See a sample week →
              </Link>
            </div>
            <div className="hero-checks">
              <span>✓ Built from real top videos</span>
              <span>✓ You approve every video</span>
              <span>✓ Nothing posted without your yes</span>
            </div>
            <small>
              Replaying a saved run. Example text and frames until captures are
              ready.
            </small>
          </div>
          <div className="hero-visual">
            <video
              ref={video}
              muted
              loop
              playsInline
              autoPlay={!motion}
              preload="metadata"
              poster="/video/poster.webp"
              aria-label="Agents research, direct and prepare a week; you approve every idea."
              data-paused={paused}
            >
              <source src="/video/hero.mp4" type="video/mp4" />
            </video>
            <Button
              tone="secondary"
              className="video-toggle"
              onClick={() => {
                const v = video.current;
                if (!v) return;
                if (v.paused) {
                  v.play().catch(() => {});
                  setPaused(false);
                } else {
                  v.pause();
                  setPaused(true);
                }
              }}
            >
              {paused ? "Play film" : "Pause film"}
            </Button>
            <div className="hero-caption">
              <Avatar agent="maher" />
              <div>
                Sample week · Café in Dubai
                <small>
                  Maher studied [N] top videos · 7 ideas ready for your yes
                </small>
              </div>
            </div>
          </div>
        </section>
        <div className="stats">
          {[
            ["[N]", "top videos studied"],
            ["[N]", "winning formats found"],
            ["7", "days planned, ready to approve"],
          ].map(([number, label]) => (
            <div className="panel" key={label}>
              <strong>{number}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <p className="muted small">
          Numbers in [brackets] are placeholders until measured.
        </p>
        <section className="cream how" id="how-it-works">
          <p className="overline">HOW IT WORKS</p>
          <h2>Built from what already works. Approved by you.</h2>
          <p>
            Your agents never guess. Every idea points to the real videos behind
            it.
          </p>
          <div className="how-grid">
            {[
              [
                "01 · AGENTS LISTEN",
                "Find what is winning",
                "Nora searches Instagram and TikTok videos from places like yours and ranks them by real engagement.",
              ],
              [
                "02 · AGENTS STUDY",
                "Learn why it works",
                "Maher breaks the top videos into hooks, shots and pacing, and shows his confidence.",
              ],
              [
                "03 · AGENTS MAKE",
                "Write and direct",
                "Sara writes the scripts. Maher turns them into a shot list and a first video.",
              ],
              [
                "04 · YOU APPROVE",
                "You say yes",
                "Adam ranks the ideas and explains why. You approve, edit or skip each one.",
              ],
            ].map(([label, title, text]) => (
              <div key={label}>
                <p className="overline">{label}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="your-team" className="team">
          <p className="overline">YOUR TEAM</p>
          <h2>Four agents. One week of content.</h2>
          <div className="team-grid">
            {agents.map((a) => (
              <div className="panel" key={a.id}>
                <Avatar agent={a.id} />
                <h3>{a.name}</h3>
                <p className="gold-text">
                  {
                    {
                      nora: "Strategy lead",
                      maher: "Video analysis and direction",
                      sara: "Content and copy",
                      adam: "Performance",
                    }[a.id]
                  }
                </p>
                <p>{a.role}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="cream proof" id="you-approve">
          <div>
            <p className="overline">YOU STAY IN CHARGE</p>
            <h2>Every idea comes with its reasons.</h2>
            <p>
              See the real videos behind each idea, then approve, edit or skip.
              Nothing is posted until you say yes.
            </p>
          </div>
          <div className="proof-card">
            <div className="spread">
              <p className="overline">DAY 3 · BEHIND THE KITCHEN</p>
              <Chip tone="gold">Based on [N] videos</Chip>
            </div>
            <h3>The 15-second breakfast reveal</h3>
            <p>
              Why it should work: this format got [N]× more views than the
              account&apos;s size would suggest. Hook in the first second, one
              clean shot, text added in editing.
            </p>
            <Link href="/approve?state=idea-open" className="button primary">
              Approve, edit or skip →
            </Link>
          </div>
        </section>
        <section className="cream team-cta">
          <div className="team-figures left">
            <Image
              src="/agents/ronnie-idle.webp"
              width={160}
              height={287}
              alt="Ronnie"
            />
            <Image
              src="/agents/maher-idle.webp"
              width={160}
              height={287}
              alt="Maher"
            />
          </div>
          <div>
            <h2>Your team is ready.</h2>
            <p>See a saved week for a café in Dubai, then approve it.</p>
            <Link href="/start" className="button accent">
              Try the preview →
            </Link>
            <small>Replaying a saved run. Nothing is posted.</small>
          </div>
          <div className="team-figures right">
            <Image
              src="/agents/adam-idle.webp"
              width={160}
              height={287}
              alt="Adam"
            />
            <Image
              src="/agents/sara-idle.webp"
              width={160}
              height={287}
              alt="Sara"
            />
          </div>
        </section>
      </main>
      <footer>
        <Logo />
        <span>Video data from Oriane · Made at the Design Hackathon</span>
        <span>© 2026 Natashh · Dubai</span>
      </footer>
    </>
  );
}
