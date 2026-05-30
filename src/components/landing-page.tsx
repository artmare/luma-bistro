"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import { motion } from "framer-motion";

type MenuCategory = "Starters" | "Main Courses" | "Desserts" | "Drinks";
type AvailabilityPeriod = "Lunch" | "Dinner" | "Weekend";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  badge?: string;
};

const highlights = [
  "Seasonal Menu",
  "Online Reservation",
  "Vienna Location",
  "Private Events",
];

const menuItems: Record<MenuCategory, MenuItem[]> = {
  Starters: [
    {
      name: "Burrata & Heirloom Tomato",
      description: "Creamy burrata, basil oil, tomato consomme, toasted sourdough.",
      price: "EUR 16",
      badge: "Vegetarian",
    },
    {
      name: "Scallop Crudo",
      description: "Hand-cut scallop, citrus dressing, fennel, pink pepper.",
      price: "EUR 19",
    },
    {
      name: "Forest Mushroom Tartlet",
      description: "Wild mushrooms, thyme custard, aged mountain cheese.",
      price: "EUR 15",
      badge: "Vegetarian",
    },
  ],
  "Main Courses": [
    {
      name: "Truffle Tagliatelle",
      description: "Fresh pasta, black truffle butter, pecorino, chive.",
      price: "EUR 28",
      badge: "Vegetarian",
    },
    {
      name: "Herb-Crusted Salmon",
      description: "Charred leek, saffron potatoes, parsley beurre blanc.",
      price: "EUR 32",
    },
    {
      name: "Braised Beef Short Rib",
      description: "Red wine jus, celeriac puree, glazed carrots.",
      price: "EUR 36",
    },
  ],
  Desserts: [
    {
      name: "Chocolate Fondant",
      description: "Warm dark chocolate, vanilla cream, sea salt caramel.",
      price: "EUR 13",
      badge: "Signature",
    },
    {
      name: "Apricot Mille-Feuille",
      description: "Crisp pastry, Wachau apricot, diplomat cream.",
      price: "EUR 12",
    },
    {
      name: "Pear & Hazelnut Pavlova",
      description: "Poached pear, toasted hazelnut, mascarpone, meringue.",
      price: "EUR 12",
      badge: "Gluten-free",
    },
  ],
  Drinks: [
    {
      name: "Golden Spritz",
      description: "Aperitif, sparkling wine, orange blossom, soda.",
      price: "EUR 11",
    },
    {
      name: "Vienna Garden",
      description: "Cucumber, elderflower, basil, lemon, mineral water.",
      price: "EUR 9",
      badge: "Non-alcoholic",
    },
    {
      name: "Reserve Riesling",
      description: "Elegant white wine selection from the Danube valley.",
      price: "EUR 13",
    },
  ],
};

const availabilitySlots: Record<AvailabilityPeriod, string[]> = {
  Lunch: ["12:00", "12:30", "13:00", "13:30"],
  Dinner: ["18:00", "19:00", "20:00", "21:00"],
  Weekend: ["10:30", "11:30", "18:30", "20:30"],
};

const featuredDishes = [
  {
    name: "Truffle Pasta",
    description: "Silky ribbons, warm cream, black truffle, herb finish.",
    tone: "from-[#dec083] via-[#7b5534] to-[#25150e]",
  },
  {
    name: "Herb-Crusted Salmon",
    description: "A bright main course with green herbs and saffron butter.",
    tone: "from-[#efb071] via-[#9f5f3a] to-[#25150e]",
  },
  {
    name: "Chocolate Fondant",
    description: "Molten center, bitter cocoa, caramel and vanilla cream.",
    tone: "from-[#8f593b] via-[#3a2119] to-[#120b08]",
  },
];

const testimonials = [
  {
    quote:
      "Luma feels intimate without being formal. The team paced our dinner beautifully.",
    name: "Clara M.",
    detail: "Dinner guest",
  },
  {
    quote:
      "The menu was seasonal, polished, and easy to explore before we booked.",
    name: "Jonas R.",
    detail: "Weekend brunch",
  },
  {
    quote:
      "We planned a small business dinner and the private menu made the evening feel effortless.",
    name: "Amelie K.",
    detail: "Private event",
  },
];

const faqs = [
  {
    question: "Do I need a reservation?",
    answer:
      "Reservations are recommended for dinner and weekends, but walk-ins are welcome when tables are available.",
  },
  {
    question: "Do you offer vegetarian options?",
    answer:
      "Yes. The seasonal menu always includes vegetarian dishes, and the team can help with dietary preferences.",
  },
  {
    question: "Can I book private events?",
    answer:
      "Yes. Luma Bistro supports birthdays, business dinners, private celebrations, and tailored menus.",
  },
  {
    question: "Do you accept group reservations?",
    answer:
      "Yes. Use the reservation form and include your guest count and any special requests.",
  },
  {
    question: "Where are you located?",
    answer: "Luma Bistro is located in Vienna, Austria.",
  },
];

const footerNav = ["About", "Menu", "Reservations", "Events", "Location", "FAQ"];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto w-full max-w-7xl px-5 py-16 sm:py-20 lg:px-8 ${className}`}>
      {children}
    </section>
  );
}

function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
}) {
  const classes =
    variant === "primary"
      ? "bg-[#d8aa62] text-[#1a100b] shadow-[0_18px_50px_rgba(216,170,98,0.22)] hover:bg-[#f0c681]"
      : "border border-[#d8aa62]/45 bg-[#fff3d7]/5 text-[#fff6e8] hover:border-[#d8aa62]";

  if (href) {
    return (
      <button
        type="button"
        onClick={() => scrollToId(href)}
        className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#f0c681] focus:ring-offset-2 focus:ring-offset-[#080604] ${classes} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#f0c681] focus:ring-offset-2 focus:ring-offset-[#080604] ${classes} ${className}`}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[28px] border border-[#d8aa62]/18 bg-[#16100c]/86 shadow-[0_26px_90px_rgba(0,0,0,0.32)] ${className}`}>
      {children}
    </div>
  );
}

function HeroVisual() {
  return (
    <Card className="relative overflow-hidden p-5 sm:p-6">
      <div className="absolute -right-24 -top-24 h-52 w-52 rounded-full bg-[#d8aa62]/16 blur-3xl" />
      <div className="flex items-center justify-between gap-4 border-b border-[#d8aa62]/15 pb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-[#d8aa62]">Tonight</p>
          <h3 className="mt-2 font-serif text-2xl text-[#fff6e8]">Reservation Preview</h3>
        </div>
        <div className="rounded-full border border-[#d8aa62]/25 px-4 py-2 text-sm text-[#d8aa62]">
          19:00
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {["Vienna room", "2 guests", "Seasonal menu", "Window table"].map((item) => (
          <div key={item} className="rounded-2xl border border-[#fff3d7]/8 bg-[#080604]/45 p-4 text-sm text-[#e8d8bd]">
            {item}
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[24px] border border-[#d8aa62]/20 bg-[#0d0907] p-5">
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0 rounded-full bg-gradient-to-br from-[#efd18f] via-[#b06739] to-[#2a130b] shadow-inner">
            <div className="absolute left-5 top-5 h-10 w-10 rounded-full bg-[#fff1cb]/35 blur-sm" />
            <div className="absolute bottom-4 right-4 h-7 w-9 rounded-full bg-[#4c6b3e]/70" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#d8aa62]">Chef note</p>
            <h4 className="mt-1 text-lg font-semibold text-[#fff6e8]">Truffle tagliatelle pairing</h4>
            <p className="mt-2 text-sm leading-6 text-[#cdbfae]">A calm booking flow paired with a visual menu highlight.</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-[#fff6e8]">{item.name}</h3>
        <span className="shrink-0 text-sm font-semibold text-[#d8aa62]">{item.price}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-[#cdbfae]">{item.description}</p>
      {item.badge ? (
        <span className="mt-5 inline-flex rounded-full border border-[#d8aa62]/25 bg-[#d8aa62]/10 px-3 py-1 text-xs font-medium text-[#f0c681]">
          {item.badge}
        </span>
      ) : null}
    </Card>
  );
}

function MenuTabs() {
  const [selected, setSelected] = useState<MenuCategory>("Starters");
  const categories = Object.keys(menuItems) as MenuCategory[];

  return (
    <div className="mt-8">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#f0c681] focus:ring-offset-2 focus:ring-offset-[#080604] ${
              selected === category
                ? "bg-[#d8aa62] text-[#1a100b]"
                : "border border-[#d8aa62]/25 bg-[#fff3d7]/5 text-[#eadcc8] hover:border-[#d8aa62]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {menuItems[selected].map((item) => (
          <MenuItemCard key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}

function ReservationForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const requiredFields = ["name", "contact", "date", "time", "guests"];
    const hasRequired = requiredFields.every((field) => String(data.get(field) || "").trim());
    const guests = Number(data.get("guests"));

    if (!hasRequired || guests < 1) {
      setMessage("Please complete the required reservation details.");
      return;
    }

    setMessage("Thank you! Your reservation request has been received.");
    form.reset();
  }

  return (
    <Card className="p-5 sm:p-7">
      <h2 className="font-serif text-4xl text-[#fff6e8]">Reserve Your Table</h2>
      <p className="mt-3 text-sm leading-6 text-[#cdbfae]">
        Share your preferred date, time, party size, and any notes for the team.
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" placeholder="Your name" />
          <Field label="Email or phone" name="contact" placeholder="hello@example.com" />
          <Field label="Date" name="date" type="date" />
          <Field label="Time" name="time" type="time" />
        </div>
        <Field label="Number of guests" name="guests" type="number" placeholder="2" min="1" />
        <label className="grid gap-2 text-sm font-medium text-[#eadcc8]">
          Special request
          <textarea
            name="request"
            rows={4}
            placeholder="Occasion, seating preference, dietary notes"
            className="min-h-28 rounded-2xl border border-[#d8aa62]/18 bg-[#080604]/60 px-4 py-3 text-[#fff6e8] outline-none transition placeholder:text-[#8d7c68] focus:border-[#d8aa62] focus:ring-2 focus:ring-[#d8aa62]/25"
          />
        </label>
        <Button type="submit" className="w-full">
          Send Reservation Request
        </Button>
        {message ? (
          <p className={`rounded-2xl px-4 py-3 text-sm ${message.startsWith("Thank") ? "bg-[#dbe8bd]/10 text-[#dbe8bd]" : "bg-[#f0c681]/10 text-[#f0c681]"}`}>
            {message}
          </p>
        ) : null}
      </form>
    </Card>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  min?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[#eadcc8]">
      {label}
      <input
        name={name}
        type={type}
        min={min}
        placeholder={placeholder}
        className="min-h-12 rounded-2xl border border-[#d8aa62]/18 bg-[#080604]/60 px-4 text-[#fff6e8] outline-none transition placeholder:text-[#8d7c68] focus:border-[#d8aa62] focus:ring-2 focus:ring-[#d8aa62]/25"
      />
    </label>
  );
}

function AvailabilitySelector() {
  const [period, setPeriod] = useState<AvailabilityPeriod>("Lunch");
  const periods = Object.keys(availabilitySlots) as AvailabilityPeriod[];

  return (
    <Card className="p-5 sm:p-7">
      <h2 className="font-serif text-4xl text-[#fff6e8]">Availability</h2>
      <p className="mt-3 text-sm leading-6 text-[#cdbfae]">
        Choose a dining window and find a table time that fits the occasion.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {periods.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPeriod(item)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#f0c681] focus:ring-offset-2 focus:ring-offset-[#080604] ${
              period === item
                ? "bg-[#d8aa62] text-[#1a100b]"
                : "border border-[#d8aa62]/25 bg-[#fff3d7]/5 text-[#eadcc8]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {availabilitySlots[period].map((slot) => (
          <button
            key={slot}
            type="button"
            className="rounded-2xl border border-[#d8aa62]/18 bg-[#080604]/50 p-4 text-left transition hover:border-[#d8aa62]/60 focus:outline-none focus:ring-2 focus:ring-[#f0c681] focus:ring-offset-2 focus:ring-offset-[#080604]"
          >
            <span className="block text-lg font-semibold text-[#fff6e8]">{slot}</span>
            <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-[#d8aa62]">
              Available
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}

function FoodCard({ dish }: { dish: (typeof featuredDishes)[number] }) {
  return (
    <Card className="overflow-hidden p-5">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[24px] bg-gradient-to-br ${dish.tone}`}>
        <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fff3d7]/25 bg-[#fff3d7]/10 shadow-[inset_0_0_40px_rgba(255,246,232,0.18)]" />
        <div className="absolute left-[28%] top-[30%] h-14 w-24 rotate-[-18deg] rounded-full bg-[#fff3d7]/20 blur-sm" />
        <div className="absolute bottom-[22%] right-[24%] h-12 w-20 rotate-12 rounded-full bg-[#4e6a42]/45" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-[#fff6e8]">{dish.name}</h3>
      <p className="mt-2 text-sm leading-6 text-[#cdbfae]">{dish.description}</p>
    </Card>
  );
}

function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <Card className="p-6">
      <p className="text-lg leading-8 text-[#fff6e8]">&quot;{item.quote}&quot;</p>
      <p className="mt-6 font-semibold text-[#d8aa62]">{item.name}</p>
      <p className="mt-1 text-sm text-[#a99680]">{item.detail}</p>
    </Card>
  );
}

function FAQAccordion() {
  const [openQuestions, setOpenQuestions] = useState<string[]>([faqs[0].question]);

  function toggle(question: string) {
    setOpenQuestions((current) =>
      current.includes(question)
        ? current.filter((item) => item !== question)
        : [...current, question],
    );
  }

  return (
    <div className="mt-8 grid gap-3">
      {faqs.map((item) => {
        const isOpen = openQuestions.includes(item.question);
        return (
          <div key={item.question} className="rounded-[24px] border border-[#d8aa62]/18 bg-[#16100c]/70">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.question)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#fff6e8] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#f0c681]"
            >
              <span>{item.question}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d8aa62]/25 text-[#d8aa62]">
                {isOpen ? "-" : "+"}
              </span>
            </button>
            {isOpen ? <p className="px-5 pb-5 text-sm leading-6 text-[#cdbfae]">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#d8aa62]/18 bg-[#070503] px-5 py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl text-[#d8aa62]">Luma Bistro</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#cdbfae]">
            Modern European dining in Vienna with seasonal menus and elegant hospitality.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#fff6e8]">Navigation</h3>
          <div className="mt-3 grid gap-2 text-sm text-[#cdbfae]">
            {footerNav.map((item) => (
              <button key={item} type="button" onClick={() => scrollToId(item.toLowerCase().replace("reservations", "reservations"))} className="text-left hover:text-[#d8aa62]">
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-[#fff6e8]">Opening Hours</h3>
          <p className="mt-3 text-sm leading-6 text-[#cdbfae]">
            Tue-Fri 12:00-22:30
            <br />
            Sat-Sun 10:30-23:00
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#fff6e8]">Social & Legal</h3>
          <p className="mt-3 text-sm leading-6 text-[#cdbfae]">
            Instagram placeholder
            <br />
            Facebook placeholder
            <br />
            Privacy Policy | Terms | Legal Notice
          </p>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080604] text-[#fff6e8]">
      <section id="hero" className="relative min-h-screen px-5 pb-14 pt-5 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_16%,rgba(216,170,98,0.18),transparent_32rem),radial-gradient(circle_at_78%_8%,rgba(131,69,35,0.18),transparent_30rem),linear-gradient(180deg,#0b0705_0%,#080604_72%,#120c08_100%)]" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#d8aa62]/15 bg-[#080604]/70 px-4 py-3 backdrop-blur">
          <button type="button" onClick={() => scrollToId("hero")} className="text-left font-serif text-xl tracking-[0.18em] text-[#d8aa62]">
            LUMA
          </button>
          <div className="hidden items-center gap-6 text-sm text-[#e0cfb8] md:flex">
            {["about", "menu", "reservations", "events", "location", "faq"].map((item) => (
              <button key={item} type="button" onClick={() => scrollToId(item)} className="capitalize transition hover:text-[#d8aa62]">
                {item}
              </button>
            ))}
          </div>
          <Button href="reservations" className="px-4">
            Reserve
          </Button>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:py-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] text-[#fff6e8] sm:text-7xl lg:text-8xl">
              Modern Dining in the Heart of Vienna
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#d9cbb8] sm:text-xl">
              Seasonal dishes, elegant atmosphere, and a seamless reservation experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="reservations">Reserve a Table</Button>
              <Button href="menu" variant="secondary">
                View Menu
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }}>
            <HeroVisual />
          </motion.div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-3 border-y border-[#d8aa62]/18 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item} className="rounded-2xl bg-[#fff3d7]/5 px-4 py-3 text-sm font-semibold text-[#eadcc8]">
              {item}
            </div>
          ))}
        </div>
      </section>

      <Section id="about" className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">A Modern European Bistro Concept</h2>
          <p className="mt-5 text-lg leading-8 text-[#cdbfae]">
            Luma Bistro is a fictional Vienna restaurant focused on modern European cuisine, seasonal ingredients, and a cozy premium atmosphere for dinner, brunch, and private events.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {["Seasonal ingredients", "Cozy premium atmosphere", "Dinner and brunch", "Private celebrations"].map((item) => (
            <Card key={item} className="p-5">
              <p className="text-lg font-semibold text-[#fff6e8]">{item}</p>
              <p className="mt-2 text-sm leading-6 text-[#cdbfae]">Thoughtful service details for an evening that feels calm and refined.</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="menu">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">Seasonal Menu</h2>
          <p className="mt-4 text-lg leading-8 text-[#cdbfae]">
            Explore seasonal dishes across starters, mains, desserts, and drinks.
          </p>
        </div>
        <MenuTabs />
      </Section>

      <Section id="reservations" className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <ReservationForm />
        <AvailabilitySelector />
      </Section>

      <Section>
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">Featured Dishes</h2>
          <p className="mt-4 text-lg leading-8 text-[#cdbfae]">
            Signature plates with warm, expressive visual pairings.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featuredDishes.map((dish) => (
            <FoodCard key={dish.name} dish={dish} />
          ))}
        </div>
      </Section>

      <Section id="events">
        <Card className="grid gap-8 overflow-hidden p-6 sm:p-8 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">Private Events</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#cdbfae]">
              Birthdays, business dinners, private celebrations, and custom menus are presented as a conversion-focused event pathway.
            </p>
            <Button href="location" className="mt-7">
              Plan an Event
            </Button>
          </div>
          <div className="relative min-h-64 rounded-[28px] bg-gradient-to-br from-[#d8aa62]/24 via-[#4b2b1a] to-[#0a0604]">
            <div className="absolute inset-6 rounded-[28px] border border-[#fff3d7]/18" />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-[#080604]/55 p-4 text-sm text-[#eadcc8]">
              Custom menu planning | private dining | seasonal pairings
            </div>
          </div>
        </Card>
      </Section>

      <Section>
        <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">Guest Reviews</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </Section>

      <Section id="location" className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
        <div>
          <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">Location & Contact</h2>
          <div className="mt-6 grid gap-4 text-[#cdbfae]">
            <p>Vienna, Austria</p>
            <p>Opening hours: Tue-Fri 12:00-22:30, Sat-Sun 10:30-23:00</p>
            <p>Phone: +43 1 234 5678</p>
            <p>Email: hello@lumabistro.example</p>
          </div>
        </div>
        <Card className="relative min-h-80 overflow-hidden p-5">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(216,170,98,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(216,170,98,0.08)_1px,transparent_1px)] bg-[size:42px_42px]" />
          <div className="absolute left-[18%] top-[24%] h-28 w-44 rotate-[-14deg] rounded-full border border-[#d8aa62]/25 bg-[#d8aa62]/8" />
          <div className="absolute right-[18%] top-[36%] h-36 w-36 rounded-full border border-[#d8aa62]/25 bg-[#1e2d22]/55" />
          <div className="absolute bottom-[20%] left-[38%] h-5 w-5 rounded-full bg-[#d8aa62] shadow-[0_0_0_12px_rgba(216,170,98,0.14)]" />
          <p className="relative z-10 text-sm uppercase tracking-[0.2em] text-[#d8aa62]">Map Placeholder</p>
        </Card>
      </Section>

      <Section id="faq">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl text-[#fff6e8] sm:text-5xl">FAQ</h2>
          <p className="mt-4 text-lg leading-8 text-[#cdbfae]">
            Practical answers for booking, dietary options, groups, and private events.
          </p>
        </div>
        <FAQAccordion />
      </Section>

      <Footer />
      <div className="bg-[#070503] px-5 pb-6 text-center text-xs text-[#8d7c68]">
        Copyright {currentYear} Luma Bistro. Fictional portfolio concept.
      </div>
    </main>
  );
}
