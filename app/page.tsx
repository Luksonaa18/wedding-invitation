
"use client";

import Header from "./components/Header/Header";
import Image from "next/image";
import image from "@/public/asd.jpg";
import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Attendance = "yes" | "no" | "";

const weddingDate = new Date("2027-06-24T17:00:00+04:00").getTime();

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  const [attendance, setAttendance] = useState<Attendance>("");
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [countdown, setCountdown] = useState({
    days: "000",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  // Wedding countdown
  useEffect(() => {
    const updateCountdown = () => {
      const difference = weddingDate - Date.now();

      if (difference <= 0) {
        setCountdown({
          days: "000",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      );
      const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
      );
      const seconds = Math.floor((difference / 1000) % 60);

      setCountdown({
        days: String(days).padStart(3, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // GSAP animations
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      // Hero entrance animation
      const heroTimeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      heroTimeline
        .from(".hero-top", {
          opacity: 0,
          y: -20,
          duration: 1,
        })
        .from(
          ".hero-eyebrow",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-title",
          {
            opacity: 0,
            y: 50,
            duration: 1.3,
          },
          "-=0.5"
        )
        .from(
          ".hero-subtitle",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.6"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            y: 15,
            duration: 0.8,
          },
          "-=0.3"
        );

      // Hero image parallax
      gsap.to(".hero-image", {
        yPercent: 12,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Animate every section as it enters the viewport
      const revealElements =
        pageRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");

      revealElements?.forEach((element) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 45,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Stagger the wedding detail cards
      gsap.from(".detail-card", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".details-grid",
          start: "top 80%",
          once: true,
        },
      });

      // Decorative line animation
      gsap.from(".story-line", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".story-line",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: pageRef }
  );

  // RSVP submission (frontend demo only)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!attendance) return;

    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <div ref={pageRef} className="overflow-hidden bg-[#F5F0E8] text-[#454239]">

        {/* HERO */}
        <section className="hero relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#39362E] text-white">

          <Image
            src={image}
            alt="ნიკა და მარიამის საქორწილო ფოტო"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="hero-image object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

          {/* Top bar */}
          <div className="hero-top absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-6 py-7 sm:px-12 sm:py-10">
            <span className="font-serif text-xl italic tracking-wide">
              N & M
            </span>

            <span className="text-[9px] uppercase tracking-[0.3em] sm:text-[10px]">
              24 ივნისი · 2027
            </span>
          </div>

          {/* Hero content */}
          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-5 text-center">

            <p className="hero-eyebrow mb-7 text-[9px] uppercase tracking-[0.5em] sm:text-[11px]">
              სიყვარულით გეპატიჟებით
            </p>

            <h1 className="hero-title font-serif text-5xl font-light italic leading-tight sm:text-7xl md:text-9xl">
              ნიკა
              <span className="mx-3 text-4xl font-normal not-italic sm:mx-6 sm:text-6xl">
                &
              </span>
              მარიამი
            </h1>

            <div className="my-8 h-px w-14 bg-[#E5D4B9]" />

            <p className="hero-subtitle max-w-md text-[10px] font-light uppercase leading-7 tracking-[0.3em] sm:text-xs">
              ერთი განსაკუთრებული დღე,
              <br />
              რომელსაც თქვენთან ერთად ვიზეიმებთ
            </p>

            <p className="mt-8 font-serif text-xl tracking-[0.25em] sm:text-2xl">
              24 · 06 · 2027
            </p>

          </div>

          {/* Scroll indicator */}
          <a
            href="#story"
            className="hero-scroll absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/80"
          >
            <span className="text-[8px] uppercase tracking-[0.4em]">
              აღმოაჩინეთ ჩვენი ისტორია
            </span>

            <span className="block h-12 w-px bg-white/70" />
          </a>
        </section>

        {/* COUNTDOWN */}
        <section className="px-6 py-24 text-center sm:py-32">
          <div data-reveal className="mx-auto max-w-3xl">

            <p className="mb-5 text-[9px] uppercase tracking-[0.45em] text-[#A18B70]">
              დიდი დღე ახლოვდება
            </p>

            <h2 className="font-serif text-3xl font-light italic sm:text-5xl">
              დღეები ჩვენს ქორწილამდე
            </h2>

            <div className="mx-auto mb-12 mt-7 h-px w-12 bg-[#BBA486]" />

            <div className="grid grid-cols-4 gap-3 sm:gap-8">

              {[
                { value: countdown.days, label: "დღე" },
                { value: countdown.hours, label: "საათი" },
                { value: countdown.minutes, label: "წუთი" },
                { value: countdown.seconds, label: "წამი" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <span className="font-serif text-3xl font-light tabular-nums sm:text-6xl">
                    {item.value}
                  </span>

                  <span className="mt-3 text-[8px] uppercase tracking-[0.25em] text-[#9C8B75] sm:text-[10px]">
                    {item.label}
                  </span>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section
          id="story"
          className="relative bg-[#EAE3D8] px-6 py-28 sm:py-40"
        >
          <div className="mx-auto max-w-5xl">

            <div data-reveal className="text-center">
              <p className="mb-6 text-[9px] uppercase tracking-[0.45em] text-[#947E63]">
                ჩვენი ისტორია
              </p>

              <h2 className="font-serif text-4xl font-light italic leading-tight sm:text-6xl md:text-7xl">
                ორი გზა,
                <br />
                ერთი ისტორია.
              </h2>
            </div>

            <div className="story-line mx-auto my-12 h-px w-full max-w-2xl bg-[#BFAE96]" />

            <div
              data-reveal
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-sm font-light leading-8 text-[#70695E] sm:text-base sm:leading-9">
                ზოგჯერ ყველაზე ლამაზი ისტორიები სრულიად მოულოდნელად იწყება.
                ჩვენი შეხვედრა, ერთად გატარებული დღეები და პატარა მოგონებები
                ერთ დიდ სიყვარულად იქცა.
              </p>

              <p className="mt-6 text-sm font-light leading-8 text-[#70695E] sm:text-base sm:leading-9">
                ახლა კი გვინდა, ჩვენი ცხოვრების ახალი თავი თქვენთან ერთად
                დავიწყოთ. ეს დღე ჩვენთვის განსაკუთრებულია და ბედნიერები
                ვიქნებით, თუ ჩვენს სიხარულს გაიზიარებთ.
              </p>

              <p className="mt-10 font-serif text-3xl italic text-[#927C61]">
                ნიკა & მარიამი
              </p>
            </div>

          </div>
        </section>

        {/* WEDDING DETAILS */}
        <section className="px-6 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">

            <div data-reveal className="mb-16 text-center">
              <p className="mb-5 text-[9px] uppercase tracking-[0.45em] text-[#9A8467]">
                ერთად აღსანიშნავი დღე
              </p>

              <h2 className="font-serif text-4xl font-light italic sm:text-6xl">
                ქორწილის დეტალები
              </h2>

              <p className="mt-5 text-xs font-light tracking-wide text-[#8D8578]">
                ყველაფერი, რაც ამ დღის შესახებ უნდა იცოდეთ
              </p>
            </div>

            <div className="details-grid grid gap-5 md:grid-cols-3">

              {/* Ceremony */}
              <div className="detail-card border border-[#DDD2C2] px-7 py-12 text-center sm:px-10">
                <span className="text-2xl text-[#A58D6D]">01</span>

                <div className="mx-auto my-6 h-px w-10 bg-[#BBA486]" />

                <h3 className="font-serif text-2xl italic">
                  ჯვრისწერა
                </h3>

                <p className="mt-5 text-xs tracking-widest text-[#9A8467]">
                  17:00
                </p>

                <p className="mt-5 text-xs leading-7 text-[#7E776D]">
                  წმინდა ტაძარი
                  <br />
                  ბათუმი, საქართველო
                </p>
              </div>

              {/* Reception */}
              <div className="detail-card border border-[#DDD2C2] bg-[#EAE3D8] px-7 py-12 text-center sm:px-10">
                <span className="text-2xl text-[#A58D6D]">02</span>

                <div className="mx-auto my-6 h-px w-10 bg-[#BBA486]" />

                <h3 className="font-serif text-2xl italic">
                  ქორწილის წვეულება
                </h3>

                <p className="mt-5 text-xs tracking-widest text-[#9A8467]">
                  19:00
                </p>

                <p className="mt-5 text-xs leading-7 text-[#7E776D]">
                  საქორწილო სივრცე
                  <br />
                  ბათუმი, საქართველო
                </p>
              </div>

              {/* Date */}
              <div className="detail-card border border-[#DDD2C2] px-7 py-12 text-center sm:px-10">
                <span className="text-2xl text-[#A58D6D]">03</span>

                <div className="mx-auto my-6 h-px w-10 bg-[#BBA486]" />

                <h3 className="font-serif text-2xl italic">
                  თარიღი
                </h3>

                <p className="mt-5 text-xs tracking-widest text-[#9A8467]">
                  24 ივნისი, 2027
                </p>

                <p className="mt-5 text-xs leading-7 text-[#7E776D]">
                  ხუთშაბათი
                  <br />
                  გელოდებით სიყვარულით
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* LOCATION */}
        <section className="bg-[#EAE3D8] px-6 py-28 text-center sm:py-36">
          <div data-reveal className="mx-auto max-w-2xl">

            <p className="mb-5 text-[9px] uppercase tracking-[0.45em] text-[#947E63]">
              სად შევხვდებით
            </p>

            <h2 className="font-serif text-4xl font-light italic sm:text-6xl">
              გელოდებით
            </h2>

            <p className="mt-7 text-sm font-light leading-8 text-[#756E63]">
              გვინდა, ეს განსაკუთრებული დღე თქვენთან ერთად გავატაროთ.
              ჩვენი საქორწილო დღის ადგილმდებარეობისა და დეტალების სანახავად
              გამოიყენეთ ქვემოთ მოცემული ბმული.
            </p>

            <a
              href="https://maps.google.com/?q=Batumi,Georgia"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-4 border border-[#AA9477] px-8 py-4 text-[9px] uppercase tracking-[0.3em] transition-all duration-500 hover:bg-[#AA9477] hover:text-white"
            >
              იხილეთ რუკაზე
              <span>↗</span>
            </a>

          </div>
        </section>

        {/* RSVP */}
        <section
          id="rsvp"
          className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40"
        >

          {/* Decorative background initials */}
          <div className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[250px] italic leading-none text-[#EAE3D8] sm:right-0 sm:text-[350px]">
            N&M
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">

            <div data-reveal className="mb-14 text-center">
              <p className="mb-5 text-[9px] uppercase tracking-[0.45em] text-[#947E63]">
                თქვენი პასუხი
              </p>

              <h2 className="font-serif text-4xl font-light italic sm:text-6xl">
                გელოდებით სიყვარულით.
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-xs font-light leading-7 text-[#81796D]">
                გთხოვთ, შეგვატყობინოთ, შეძლებთ თუ არა ჩვენს განსაკუთრებულ
                დღეს დასწრებას.
              </p>

              <p className="mt-4 text-[9px] uppercase tracking-[0.25em] text-[#A18B70]">
                პასუხის მიღების ბოლო ვადა — 10 ივნისი
              </p>
            </div>

            <div
              data-reveal
              className="border border-[#E0D6C8] bg-[#FBF9F5] p-6 shadow-[0_20px_80px_rgba(80,65,45,0.06)] sm:p-12"
            >

              {submitted ? (
                <div
                  className="py-12 text-center"
                  aria-live="polite"
                >
                  <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#B8A384] font-serif text-2xl italic text-[#927C61]">
                    ✓
                  </div>

                  <h3 className="font-serif text-3xl italic sm:text-4xl">
                    დიდი მადლობა!
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#81796D]">
                    {guestName}, მადლობა პასუხისთვის.
                    <br />
                    {attendance === "yes"
                      ? "მოუთმენლად ველით თქვენთან შეხვედრას!"
                      : "ძალიან დაგვწყდება გული, რომ ვერ იქნებით ჩვენთან."}
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 border-b border-[#A58D6D] pb-1 text-[9px] uppercase tracking-[0.3em] text-[#927C61]"
                  >
                    პასუხის შეცვლა
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-9">

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="guestName"
                      className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-[#8E7D68]"
                    >
                      თქვენი სახელი და გვარი *
                    </label>

                    <input
                      id="guestName"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="შეიყვანეთ თქვენი სახელი"
                      className="w-full border-b border-[#D8CCBB] bg-transparent py-4 text-sm outline-none transition-colors placeholder:text-[#B3A99B] focus:border-[#927C61]"
                    />
                  </div>

                  {/* Attendance */}
                  <fieldset>
                    <legend className="mb-5 text-[9px] uppercase tracking-[0.25em] text-[#8E7D68]">
                      შეძლებთ ჩვენს ქორწილში დასწრებას? *
                    </legend>

                    <div className="grid gap-3 sm:grid-cols-2">

                      <label
                        className={`flex cursor-pointer items-center gap-4 border p-5 transition-all duration-300 ${
                          attendance === "yes"
                            ? "border-[#927C61] bg-[#F0EAE1]"
                            : "border-[#E2D8CB] hover:border-[#B8A384]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value="yes"
                          required
                          checked={attendance === "yes"}
                          onChange={() => setAttendance("yes")}
                          className="accent-[#927C61]"
                        />

                        <span className="text-xs text-[#665F54]">
                          დიახ, აუცილებლად მოვალ
                        </span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-center gap-4 border p-5 transition-all duration-300 ${
                          attendance === "no"
                            ? "border-[#927C61] bg-[#F0EAE1]"
                            : "border-[#E2D8CB] hover:border-[#B8A384]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value="no"
                          required
                          checked={attendance === "no"}
                          onChange={() => setAttendance("no")}
                          className="accent-[#927C61]"
                        />

                        <span className="text-xs text-[#665F54]">
                          სამწუხაროდ, ვერ მოვდივარ
                        </span>
                      </label>

                    </div>
                  </fieldset>

                  {/* Guest count */}
                  {attendance === "yes" && (
                    <div>
                      <label
                        htmlFor="guestCount"
                        className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-[#8E7D68]"
                      >
                        რამდენი ადამიანი დაესწრება?
                      </label>

                      <select
                        id="guestCount"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full border-b border-[#D8CCBB] bg-transparent py-4 text-sm text-[#665F54] outline-none focus:border-[#927C61]"
                      >
                        <option value="1">1 ადამიანი</option>
                        <option value="2">2 ადამიანი</option>
                        <option value="3">3 ადამიანი</option>
                        <option value="4">4 ადამიანი</option>
                      </select>
                    </div>
                  )}

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-3 block text-[9px] uppercase tracking-[0.25em] text-[#8E7D68]"
                    >
                      პირადი შეტყობინება
                    </label>

                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="დაგვიტოვეთ პატარა სურვილი ან შეტყობინება..."
                      className="w-full resize-none border-b border-[#D8CCBB] bg-transparent py-4 text-sm outline-none placeholder:text-[#B3A99B] focus:border-[#927C61]"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-5 bg-[#88765E] px-8 py-5 text-[9px] uppercase tracking-[0.35em] text-white transition-all duration-500 hover:bg-[#6F5F4B]"
                  >
                    პასუხის დადასტურება

                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </button>

                  <p className="text-center text-[9px] text-[#A69B8B]">
                    დემო ვერსია · პასუხები ჯერ სერვერზე არ იგზავნება
                  </p>

                </form>
              )}

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#EAE3D8] px-6 py-20 text-center">

          <p className="mb-8 text-[9px] uppercase tracking-[0.4em] text-[#947E63]">
            სიყვარულით გელოდებით
          </p>

          <h2 className="font-serif text-5xl font-light italic sm:text-7xl">
            ნიკა & მარიამი
          </h2>

          <div className="mx-auto my-8 h-px w-12 bg-[#BBA486]" />

          <p className="text-[9px] uppercase tracking-[0.3em] text-[#928675]">
            24 ივნისი · 2027 · ბათუმი
          </p>

          <p className="mt-14 text-[8px] uppercase tracking-[0.25em] text-[#A69B8B]">
            Made with love
          </p>

        </footer>

      </div>
    </>
  );
}
