import { useEffect, useState } from "react";
import {
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const gradients = [
  "from-indigo-500 via-purple-500 to-pink-500",
  "from-emerald-500 via-teal-500 to-cyan-500",
  "from-orange-500 via-amber-500 to-yellow-400",
  "from-rose-500 via-pink-500 to-fuchsia-500",
  "from-sky-500 via-blue-500 to-indigo-500",
];

const CARD_WIDTH = 360; // px
const GAP = 32; // gap-8

const UpcomingEventsCarousel = ({ events = [] }) => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const next = () =>
    setIndex((i) => (i + 1) % events.length);

  const prev = () =>
    setIndex((i) =>
      i === 0 ? events.length - 1 : i - 1
    );

  useEffect(() => {
    if (!events.length) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [events.length]);

  if (!events.length) return null;

  return (
    <div className="my-16 relative">
      <div className="relative overflow-hidden">

        {/* ARROWS */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20
                     p-3 rounded-full bg-white/80 backdrop-blur
                     shadow hover:scale-110 transition"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20
                     p-3 rounded-full bg-white/80 backdrop-blur
                     shadow hover:scale-110 transition"
        >
          <ChevronRight />
        </button>

        {/* SLIDER TRACK */}
        <div className="overflow-hidden">
          <div
            className="flex gap-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(50% - ${
                index * (CARD_WIDTH + GAP) + CARD_WIDTH / 2
              }px))`,
            }}
          >
            {events.map((event, i) => (
              <EventCard
                key={event.eventId}
                event={event}
                gradient={gradients[i % gradients.length]}
                active={i === index}
                onClick={() =>
                  navigate(`/volunteer/events/${event.eventId}`)
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* DOTS */}
      <div className="mt-8 flex justify-center gap-2">
        {events.map((_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full transition
              ${i === index
                ? "bg-indigo-600 scale-125"
                : "bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default UpcomingEventsCarousel;



const EventCard = ({ event, gradient, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        w-[360px] shrink-0 cursor-pointer
        rounded-3xl overflow-hidden
        bg-white/70 backdrop-blur-xl
        border border-white/40

        transition-all duration-700
        shadow-[0_20px_60px_rgba(0,0,0,0.18)]
        ${active && "drop-shadow-[0_0_12px_rgba(99,102,241,0.35)]"}

      `}
    >
      {/* FAKE IMAGE HEADER */}
      <div className={`h-40 bg-gradient-to-br ${gradient} relative`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_60%)]" />
        <Sparkles className="absolute bottom-4 right-4 text-white/80 w-7 h-7 animate-pulse" />
      </div>

      {/* CONTENT */}
      <div className="p-6 space-y-4">
        {/* 3D TITLE */}
        <div className="perspective-[800px]">
          <h3
            className="
              text-xl font-extrabold tracking-wide text-gray-900

              transform-gpu
              transition-all duration-500
              transform-style-preserve-3d

              hover:rotate-x-[6deg]
              hover:-translate-y-[2px]

              [text-shadow:
                0_1px_0_#e5e7eb,
                0_2px_0_#d1d5db,
                0_3px_0_#9ca3af,
                0_6px_12px_rgba(0,0,0,0.25)
              ]
            "
          >
            {event.Name}
          </h3>
        </div>


        <div className="flex gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4 text-indigo-500" />
            {event.startDate}
          </span>

          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-rose-500" />
            {event.City}
          </span>
        </div>

        <button
          className="
            mt-4 w-full py-3 rounded-xl
            bg-gradient-to-r from-indigo-600 to-cyan-600
            text-white font-semibold
            hover:from-indigo-700 hover:to-cyan-700
            transition
          "
        >
          View Event →
        </button>
      </div>
    </div>
  );
};
