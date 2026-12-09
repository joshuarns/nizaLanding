import Image from "next/image";
import {
  BedDouble,
  CalendarDays,
  CircleArrowRight,
  Factory,
  Grid2x2,
  House,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Route,
  Store,
  UserCheck,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Slideshow } from "@/components/slideshow";
import { HubSpotForm } from "@/components/hubspot-form";

const img = (name: string) => `/images/${name}`;

const highlights = [
  { icon: Route, title: "Conectividad inmediata" },
  { icon: Factory, title: "Cercanía con zonas industriales" },
  { icon: Store, title: "Servicios y comercios a pocos minutos" },
];

const amenities = [
  { src: "acceso-controlado.png", title: "Acceso Controlado" },
  { src: "albercas.jpg", title: "Alberca" },
  { src: "jacuzzi.jpg", title: "Jacuzzi" },
  { src: "chapoteadero.jpg", title: "Chapoteadero" },
  { src: "salon-multiusos.jpg", title: "Salón Multiusos" },
  { src: "terraza-club.jpg", title: "Terraza Club" },
  { src: "asador.jpg", title: "Gazebos con Asador" },
  { src: "area-infantil.jpg", title: "Área Infantil" },
];

const models = [
  {
    name: "Prototipo Allure",
    image: "MONTSE-FL-D.jpg",
    specs: ["3 Recamaras", "Terreno: 90 m²", "Construcción: 82.94 m²"],
  },
  {
    name: "Prototipo Elan",
    image: "FC-F2-P651.jpg",
    specs: ["2 recámaras", "Terreno: 90 m²", "Construcción: 67.28 m²"],
  },
];

const slideshow = [
  "F1-P-65-FRONTAL-C.jpg",
  "PA-F1-P65.jpg",
  "FC-F2-P65.jpg",
  "PB-F1-P65.jpg",
  "F2-FRONTAL-P-65-C.jpg",
  "FC-F1-P65.jpg",
].map(img);

const steps = [
  { icon: Pencil, title: "1.- Déjanos tus datos" },
  { icon: UserCheck, title: "2.- Recibe Asesoría Personalizada" },
  { icon: CalendarDays, title: "3.- Agenda Tu Visita" },
  { icon: House, title: "4.- Conoce y aparta tu nueva casa" },
];

const specIcons = [BedDouble, Grid2x2, Grid2x2];

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-display text-[17.6px] leading-none font-extrabold ${className}`}>{children}</p>;
}

function SectionTitle({ children, className = "text-ink" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[36px] leading-[1.2] font-extrabold md:text-[52.8px] ${className}`}>{children}</h2>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <a href="#models" className="sr-only focus:not-sr-only">
        Ir al contenido
      </a>

      {/* ───────── Hero ───────── */}
      <section className="relative isolate flex min-h-[900px] flex-col overflow-hidden rounded-b-[50px] text-white md:rounded-b-[100px]">
        <Image src={img("MONTSE-FL-D.jpg")} alt="Fachada Niza Residencial" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest to-transparent" />

        <header className="flex justify-center pt-[30px]">
          <Image src={img("habi-logo.png")} alt="Habi — La mejor casa" width={200} height={119} priority className="w-[140px] md:w-[200px]" />
        </header>

        <div className="mx-auto mt-auto grid w-full max-w-site gap-10 px-6 pt-16 pb-20 md:grid-cols-[1fr_474px] md:items-end md:px-0 md:pb-24">
          <Reveal from="left">
            <Image src={img("logo-niza-blanco.png")} alt="Niza Residencial" width={300} height={161} className="mb-4 w-[200px] md:w-[300px]" />
            <h2 className="font-display text-xl leading-tight font-extrabold">Casas en avenida y privada en Villa de Pozos</h2>
            <h1 className="mt-4 font-display text-[52px] leading-[1.2] font-extrabold md:text-[80px]">
              Niza
              <br />
              Residencial
            </h1>
          </Reveal>

          <Reveal from="right" delay={0.15}>
            <h2 className="font-display text-xl leading-tight font-extrabold">Bienvenido a Niza.</h2>
            <p className="mt-6 text-mist">
              Una nueva forma de vivir en Villa de Pozos. Casas modernas de 2 y 3 recámaras, diseñadas para crecer contigo en
              una zona con alta plusvalía.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#form" className="btn bg-brand text-white hover:bg-white hover:text-brand">
                ¡Agenda una cita!
              </a>
              <a href="#models" className="btn group text-white hover:text-brand">
                ¡Conoce los modelos!
                <CircleArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Ubicación ───────── */}
      <section className="mx-auto max-w-site px-6 py-24 md:px-0">
        <Reveal className="text-center">
          <Eyebrow className="text-brand">Niza Residencial</Eyebrow>
          <SectionTitle className="mt-4 text-ink">Vive en una zona con plusvalía</SectionTitle>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[610px_1fr] lg:gap-[60px]">
          <Reveal from="left" className="flex gap-6">
            <Image
              src={img("F2-FRONTAL-P-65-C.jpg")}
              alt="Fachada prototipo"
              width={213}
              height={400}
              className="h-[400px] w-[35%] rounded-[20px] object-cover"
            />
            <Image
              src={img("PB-F1-P65.jpg")}
              alt="Planta baja vista aérea"
              width={372}
              height={495}
              className="h-auto w-[61%] rounded-[20px] object-cover"
            />
          </Reveal>

          <Reveal from="right" delay={0.1}>
            <p className="border-t border-black/10 pt-6">
              Niza se encuentra estratégicamente ubicado en Villa de Pozos, San Luis Potosí, una zona en crecimiento con
              excelente conectividad y cercanía a parques industriales, escuelas y servicios clave para tu día a día.
            </p>
            <h4 className="mt-6 text-[25.6px] leading-[1.3] font-extrabold text-ink">Ubicación privilegiada</h4>
            <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-start gap-5">
                  <span className="grid size-[60px] shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Icon className="size-[30px]" />
                  </span>
                  <h5 className="text-[20.8px] leading-[1.4] font-bold text-ink">{title}</h5>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── Amenidades ───────── */}
      <section className="mx-auto max-w-site px-6 pb-24 md:px-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_610px] lg:items-end">
          <Reveal from="left">
            <SectionTitle>Amenidades para disfrutar todos los días.</SectionTitle>
            <p className="mt-4 font-display text-[36px] leading-[1.2] font-extrabold text-brand md:text-[52.8px]">Próximamente...</p>
          </Reveal>
          <Reveal from="right">
            <p>
              Vive en un entorno pensado para convivir, relajarte y crear momentos especiales con tu familia, gracias a sus
              áreas verdes equipadas para el descanso, la recreación y la vida al aire libre.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {amenities.map(({ src, title }, i) => (
            <li key={title}>
              <Reveal delay={(i % 5) * 0.08} className="group flex flex-col items-center text-center">
                <Image
                  src={img(src)}
                  alt={title}
                  width={179}
                  height={179}
                  className="size-[140px] transition-transform duration-500 group-hover:scale-105 md:size-[179px]"
                />
                <h3 className="mt-4 text-[17px] leading-[1.4] font-bold text-ink md:text-[20.8px]">{title}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Modelos ───────── */}
      <section id="models" className="scroll-mt-0 bg-forest pt-24 text-white">
        <div className="mx-auto max-w-site px-6 md:px-0">
          <Reveal from="down" className="text-center">
            <Eyebrow className="text-accent-red">Elige el hogar que mejor se adapta a tus necesidades</Eyebrow>
            <SectionTitle className="mt-4 text-white">Modelos de vivienda</SectionTitle>
          </Reveal>

          <Reveal className="mt-14 grid gap-5 md:grid-cols-2">
            {models.map((m) => (
              <a
                key={m.name}
                href={img(m.image)}
                target="_blank"
                className="group relative flex h-[412px] items-end overflow-hidden rounded-[20px]"
              >
                <Image
                  src={img(m.image)}
                  alt={m.name}
                  fill
                  sizes="(min-width: 768px) 630px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-forest" />
                <div className="relative w-full p-8 md:px-12 md:pb-10">
                  <h3 className="text-[28px] leading-[1.2] font-extrabold md:text-[35.2px]">{m.name}</h3>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 overflow-hidden transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:mt-3 md:group-hover:max-h-20 md:group-hover:opacity-100 max-md:mt-3">
                    {m.specs.map((s, i) => {
                      const Icon = specIcons[i];
                      return (
                        <li key={s} className="flex items-center gap-1.5 text-white">
                          <Icon className="size-[17px]" />
                          {s}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal className="py-20 text-center">
            <h3 className="text-[26px] leading-[1.2] font-extrabold md:text-[35.2px]">Pregunta por disponibilidad y promociones</h3>
            <a href="#form" className="btn mt-8 bg-brand text-white hover:bg-white hover:text-brand">
              Solicitar información
            </a>
          </Reveal>
        </div>
      </section>

      {/* ───────── Casa ideal ───────── */}
      <section className="border-t border-white/20 bg-forest py-0 text-white">
        <div className="mx-auto grid max-w-site gap-5 px-6 py-0 md:grid-cols-2 md:px-0">
          <Reveal from="left" className="relative min-h-[403px] overflow-hidden rounded-[20px]">
            <Slideshow images={slideshow} />
          </Reveal>
          <Reveal from="right" className="flex flex-col justify-center rounded-[20px] bg-brand p-8 md:p-12">
            <h3 className="text-[28px] leading-[1.2] font-extrabold md:text-[35.2px]">La casa ideal para tu familia</h3>
            <p className="mt-6 text-mist">
              Imagina disfrutar espacios perfectos para tus reuniones, áreas sociales cómodas y zonas pensadas para crear
              momentos increíbles todos los días.
              <br />
              <strong className="text-white">Niza</strong> te ofrece un entorno tranquilo, funcional, en una zona con gran
              crecimiento y conectividad para tu vida diaria y la de tu familia.
            </p>
            <a href="#form" className="btn group mt-8 self-start bg-white text-brand hover:bg-forest hover:text-white">
              Contáctanos y conoce tu próximo hogar
              <CircleArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
        <div className="h-24 rounded-t-[50px] bg-white md:h-[100px] md:rounded-t-[100px]" />
      </section>

      {/* ───────── Pasos ───────── */}
      <section className="mx-auto -mt-px max-w-site px-6 md:px-0">
        <Reveal className="relative isolate grid min-h-[518px] items-end gap-8 overflow-hidden rounded-[30px] p-8 text-white md:grid-cols-[1fr_470px] md:p-[30px] md:pl-12">
          <Image src={img("FC-F2-P65.jpg")} alt="" fill sizes="1280px" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent to-forest" />
          <SectionTitle className="pb-6 text-white">¡Comprar en Niza es muy sencillo!</SectionTitle>
          <div className="self-stretch rounded-[20px] bg-white/[0.07] p-8 backdrop-blur-md">
            <h4 className="text-center text-[22px] leading-[1.3] font-extrabold md:text-[25.6px]">Sigue Estos Sencillos Pasos</h4>
            <ol className="mt-8 space-y-[35px]">
              {steps.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-5">
                  <span className="grid size-[50px] shrink-0 place-items-center rounded-full bg-brand">
                    <Icon className="size-[22px]" />
                  </span>
                  <span className="font-display text-[17.6px] font-bold">{title}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* ───────── Formulario ───────── */}
      <section id="form" className="mx-auto max-w-site scroll-mt-10 px-6 pt-24 pb-24 md:px-0">
        <Reveal className="text-center">
          <SectionTitle>Recibe más información</SectionTitle>
          <p className="mt-4">Déjanos tus datos y uno de nuestros asesores se pondrá en contacto contigo.</p>
        </Reveal>
        <Reveal className="mt-14 grid overflow-hidden rounded-[40px] md:grid-cols-2">
          <div className="flex items-center justify-center bg-brand p-8 md:p-14">
            <HubSpotForm />
          </div>
          <div className="relative min-h-[400px] md:min-h-[641px]">
            <Image src={img("MONTSE-C.jpg")} alt="Fachada Niza" fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      {/* ───────── Footer ───────── */}
      <footer className="bg-forest text-white">
        <div className="mx-auto grid max-w-site items-center gap-10 px-6 py-14 md:grid-cols-[300px_1fr_1px_340px] md:px-0 md:py-0">
          <Image src={img("habi-logo.png")} alt="Habi — La mejor casa" width={202} height={120} className="md:my-[60px]" />
          <p className="max-w-[460px] text-mist">
            Beroof is a trusted roofing service provider delivering quality, durability, and safety for both residential and
            commercial properties.
          </p>
          <div className="hidden self-stretch bg-white/20 md:block" />
          <div className="md:py-10 md:pl-6">
            <h5 className="text-[20.8px] leading-[1.4] font-bold">Información de contacto</h5>
            <ul className="mt-5 space-y-6 font-display text-[17.6px] font-bold">
              <li>
                <a href="tel:4448177771" className="flex items-center gap-5 hover:text-brand">
                  <Phone className="size-5 text-brand" /> 444 817 7771
                </a>
              </li>
              <li>
                <a href="mailto:atencion@habi.com.mx" className="flex items-center gap-5 hover:text-brand">
                  <Mail className="size-5 text-brand" /> atencion@habi.com.mx
                </a>
              </li>
              <li className="flex items-center gap-5">
                <MapPin className="size-5 text-brand" /> Villa de Pozos
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
