import Image from "next/image";
import Link from "next/link";

const services = [
  ["Strzyżenie męskie / Men's haircut", "100 zł"],
  ["Combo: strzyżenie męskie + broda", "145 zł"],
  ["Trymowanie brody / Beard trim", "75 zł"],
  ["Combo VIP: strzyżenie + broda + masaż + wosk", "175 zł"],
  ["Combo VIP Plus: combo, masaż twarzy, maska, depilacja", "230 zł"],
];

const reviews = [
  {
    name: "Michał N***",
    text: "Monika słucha i myśli, zanim chwyci za nożyczki — rzadka cecha. Mam wymagające, średniej długości loki i wysokie oczekiwania. Oba wyzwania zaliczyła bez problemu. Pierwszy raz od dawna wychodzę z salonu bez żalu. Zdecydowanie wrócę.",
  },
  {
    name: "Wojciech K*******",
    text: "Profesjonalne usługi, super atmosfera a warkoczyki trzymały się naprawdę długo!",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#efe3d1] text-[#211813]">
      <section className="relative min-h-screen overflow-hidden px-6 py-8">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(239,227,209,0.96),rgba(239,227,209,0.78),rgba(80,46,28,0.45))]" />
        <div className="absolute inset-0 opacity-30 bg-[url('/images/pattern.svg')]" />

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#b77746]/35 blur-3xl" />
        <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-[#3b2418]/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-[420px] w-[420px] rounded-full bg-[#d9a66d]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <nav className="flex items-center justify-between rounded-full border border-[#2c1c13]/10 bg-white/65 px-5 py-3 shadow-2xl backdrop-blur-xl">
            <Image
              src="/images/logo.jpg"
              alt="M Barbershop logo"
              width={145}
              height={85}
              className="rounded-full bg-white object-contain p-2"
            />

            <div className="hidden gap-8 text-sm font-semibold text-[#4f3828] md:flex">
              <a className="transition hover:text-[#a06435]" href="#uslugi">Usługi</a>
              <a className="transition hover:text-[#a06435]" href="#galeria">Galeria</a>
              <a className="transition hover:text-[#a06435]" href="#opinie">Opinie</a>
              <a className="transition hover:text-[#a06435]" href="#kontakt">Kontakt</a>
            </div>

            <Link
              href="tel:731112313"
              className="rounded-full bg-[#211813] px-6 py-3 text-sm font-semibold text-white transition hover:scale-105 hover:bg-[#a06435]"
            >
              Zadzwoń
            </Link>
          </nav>

          <div className="grid min-h-[82vh] items-center gap-16 pt-16 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="animate-fadeUp">
              <div className="mb-6 inline-flex rounded-full border border-[#5f3c27]/15 bg-white/55 px-5 py-2 text-sm font-semibold text-[#7d512f] shadow-lg backdrop-blur">
                ⭐ 4,8 / 188 opinii Google
              </div>

              <p className="mb-5 text-sm uppercase tracking-[0.5em] text-[#8a5a36]">
                M Barbershop & Men Spa
              </p>

              <h1 className="font-serif text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl">
                Barbering z klasą, stylem i charakterem
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-[#5d4535]">
                Profesjonalne strzyżenie męskie, pielęgnacja brody oraz usługi
                Men Spa w salonie przy Stefana Rogozińskiego 6 w Krakowie.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="tel:731112313"
                  className="rounded-full bg-[#211813] px-8 py-4 font-semibold text-white shadow-2xl transition hover:scale-105 hover:bg-[#a06435]"
                >
                  Umów wizytę
                </Link>

                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Stefana+Rogozi%C5%84skiego+6+31-559+Krak%C3%B3w"
                  target="_blank"
                  className="rounded-full border border-[#211813]/20 bg-white/55 px-8 py-4 font-semibold shadow-lg backdrop-blur transition hover:bg-white"
                >
                  Wyznacz trasę
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rotate-3 rounded-[3.5rem] bg-[#211813]" />
              <div className="absolute -right-8 -top-8 z-10 rounded-full bg-white px-6 py-4 text-center shadow-2xl">
                <p className="text-3xl font-bold">5.0</p>
                <p className="text-xs font-semibold text-[#7d512f]">1057 opinii</p>
              </div>

              <Image
                src="/images/hero.jpg"
                alt="M Barbershop & Men Spa"
                width={1200}
                height={800}
                priority
                className="relative z-[1] h-[620px] rounded-[3.5rem] object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="uslugi" className="relative overflow-hidden px-6 py-28">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#efe3d1,#f8f1e8)]" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#b77746]/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#8a5a36]">
            Cennik
          </p>

          <h2 className="font-serif text-5xl font-bold md:text-7xl">
            Przykładowe usługi
          </h2>

          <p className="mt-5 max-w-2xl text-[#6d5240]">
            Cennik ma charakter przykładowy. Pełna oferta dostępna jest na
            miejscu lub po kontakcie z salonem.
          </p>

          <div className="mt-12 grid gap-5">
            {services.map(([name, price]) => (
              <div
                key={name}
                className="group flex flex-col justify-between gap-4 rounded-[2rem] border border-[#211813]/10 bg-white/70 p-6 shadow-xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white md:flex-row md:items-center"
              >
                <span className="text-lg font-medium">{name}</span>
                <span className="rounded-full bg-[#211813] px-6 py-3 text-xl font-semibold text-white transition group-hover:bg-[#a06435]">
                  {price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="relative overflow-hidden bg-[#211813] px-6 py-28 text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern.svg')]" />
        <div className="absolute -left-24 top-24 h-96 w-96 rounded-full bg-[#a06435]/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#d7b894]">
            Galeria
          </p>

          <h2 className="font-serif text-5xl font-bold md:text-7xl">
            Przykładowe realizacje
          </h2>

          <p className="mt-5 max-w-2xl text-zinc-300">
            Zdjęcia przedstawiają przykładowe efekty strzyżenia.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Image
              src="/images/haircut-1.jpg"
              alt="Przykładowa fryzura męska"
              width={900}
              height={1100}
              className="h-[580px] rounded-[2.5rem] object-cover shadow-2xl transition duration-500 hover:scale-[1.025]"
            />
            <Image
              src="/images/haircut-2.jpg"
              alt="Przykładowa fryzura męska"
              width={900}
              height={1100}
              className="h-[580px] rounded-[2.5rem] object-cover shadow-2xl transition duration-500 hover:scale-[1.025]"
            />
          </div>
        </div>
      </section>

      <section id="opinie" className="relative overflow-hidden px-6 py-28">
        <div className="absolute inset-0 bg-[#f8f1e8]" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#8a5a36]">
            Opinie
          </p>

          <h2 className="font-serif text-5xl font-bold md:text-7xl">
            Klienci o salonie
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-[2.5rem] border border-[#211813]/10 bg-white/75 p-8 shadow-xl backdrop-blur transition hover:-translate-y-1"
              >
                <div className="mb-5 text-xl text-[#a06435]">★★★★★</div>
                <p className="leading-8 text-[#5d4535]">“{review.text}”</p>
                <p className="mt-6 font-semibold">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="relative overflow-hidden px-6 py-28">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#211813,#4b2f20)]" />
        <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern.svg')]" />

        <div className="relative mx-auto grid max-w-6xl gap-10 rounded-[3rem] bg-white/90 p-8 shadow-2xl backdrop-blur lg:grid-cols-2 lg:p-12">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#8a5a36]">
              Kontakt
            </p>

            <h2 className="font-serif text-4xl font-bold md:text-6xl">
              Umów wizytę w M Barbershop & Men Spa
            </h2>

            <div className="mt-8 space-y-4 text-lg text-[#5d4535]">
              <p><strong>Adres:</strong> Stefana Rogozińskiego 6, 31-559 Kraków</p>
              <p><strong>Telefon:</strong> 731 112 313</p>
              <p><strong>Godziny:</strong> Otwarte · zamknięcie: 20:00</p>
              <p>
                <strong>Udogodnienia:</strong> usługi na miejscu, toaleta,
                toaleta unisex, płatności kartą i mobilne NFC.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="tel:731112313"
                className="rounded-full bg-[#211813] px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-[#a06435]"
              >
                Zadzwoń teraz
              </Link>

              <Link
                href="https://www.google.com/maps/search/?api=1&query=Stefana+Rogozi%C5%84skiego+6+31-559+Krak%C3%B3w"
                target="_blank"
                className="rounded-full border border-[#211813]/20 px-8 py-4 font-semibold transition hover:bg-[#211813] hover:text-white"
              >
                Otwórz mapę
              </Link>
            </div>
          </div>

          <iframe
            title="Mapa M Barbershop Kraków"
            src="https://www.google.com/maps?q=Stefana%20Rogozi%C5%84skiego%206%2031-559%20Krak%C3%B3w&output=embed"
            className="h-[440px] w-full rounded-[2rem] border-0 shadow-xl"
            loading="lazy"
          />
        </div>
      </section>

      <footer className="bg-[#211813] px-6 py-10 text-center text-sm text-[#d7b894]">
        © M Barbershop & Men Spa — strona informacyjna
      </footer>
    </main>
  );
}