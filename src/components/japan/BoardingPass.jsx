import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import config from '../../config/birthday.config';
import { originFrom } from '../../worlds';

const NOTCH = 'radial-gradient(circle 12px at 72% 0, #0000 97%, #000)';
const NOTCH_B = 'radial-gradient(circle 12px at 72% 100%, #0000 97%, #000)';
const mask = `${NOTCH} top / 100% 51% no-repeat, ${NOTCH_B} bottom / 100% 51% no-repeat`;

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-[#9a6b9e] sm:text-[0.6rem]">{label}</p>
      <p className="font-display text-base font-bold leading-tight text-[#3d1f4e] sm:text-lg">{value}</p>
    </div>
  );
}

/** A boarding pass to a secret destination. */
export default function BoardingPass({ onOpen }) {
  const { japan } = config;

  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        onClick={(e) => onOpen(originFrom(e))}
        aria-label="Open your boarding pass"
        initial={{ opacity: 0, y: 40, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -2 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="group relative block w-[min(92vw,560px)] text-left"
        style={{ filter: 'drop-shadow(0 18px 30px rgba(60,20,70,0.45)) drop-shadow(0 0 24px rgba(255,200,220,0.35))' }}
      >
        <div className="relative flex overflow-hidden rounded-2xl" style={{ WebkitMask: mask, mask }}>
          {/* main part */}
          <div className="relative w-[72%] bg-gradient-to-br from-[#fffaf2] via-[#fff1f4] to-[#ffe2ec] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.25em] text-[#c0577f] sm:text-xs">
                <Plane size={14} /> {japan.ticketTitle}
              </span>
              <span className="text-[0.6rem] font-semibold tracking-[0.15em] text-[#9a6b9e] sm:text-xs">{japan.flight}</span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-3xl font-bold leading-none text-[#3d1f4e] sm:text-4xl">{japan.from}</p>
                <p className="mt-1 text-[0.65rem] text-[#7a5a85] sm:text-xs">{japan.fromCity}</p>
              </div>
              <div className="relative mx-1 flex-1">
                <div className="h-px w-full border-t-2 border-dotted border-[#d9a3c0]" />
                <motion.span
                  className="absolute -top-[9px] text-[#c0577f]"
                  animate={{ left: ['0%', '82%'] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
                >
                  <Plane size={18} className="fill-[#f7a8c4]" />
                </motion.span>
              </div>
              <div className="text-right">
                <motion.p
                  className="font-display text-3xl font-bold leading-none text-[#c0577f] sm:text-4xl"
                  animate={{ opacity: [1, 0.45, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  {japan.to}
                </motion.p>
                <p className="mt-1 text-[0.65rem] text-[#7a5a85] sm:text-xs">{japan.toCity}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-dashed border-[#e7c3d5] pt-3">
              <Field label="Passenger" value={japan.passenger} />
              <Field label="Seat" value={japan.seat} />
              <Field label="Gate" value={japan.gate} />
            </div>
          </div>

          {/* stub */}
          <div className="relative flex w-[28%] flex-col items-center justify-between border-l-2 border-dashed border-white/80 bg-gradient-to-b from-[#f7a8c4] via-[#e7b6e6] to-[#c9b3ff] px-2 py-4 text-white">
            <p className="text-[0.55rem] font-bold uppercase tracking-[0.3em] sm:text-[0.65rem]">Admit one</p>
            <div className="flex h-12 w-[78%] items-stretch justify-between sm:h-14" aria-hidden>
              {[3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3].map((w, i) => (
                <span key={i} className="bg-[#3d1f4e]/75" style={{ width: w }} />
              ))}
            </div>
            <p className="font-display text-lg font-bold sm:text-2xl">{japan.seat}</p>
          </div>

          {/* shine sweep */}
          <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[110%] group-hover:opacity-100" />
        </div>
      </motion.button>

      <motion.p
        className="mt-5 font-display text-lg italic text-[#5a2f5f]"
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        {japan.ticketHint} ✈
      </motion.p>
    </div>
  );
}
