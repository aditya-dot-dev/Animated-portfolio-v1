"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Section 1 (0% scroll)
  const opacity1 = useTransform(progress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.2], ["0vh", "-20vh"]);

  // Section 2 (30% scroll)
  const opacity2 = useTransform(progress, [0.15, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.15, 0.5], ["20vh", "-20vh"]);

  // Section 3 (60% scroll)
  const opacity3 = useTransform(progress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.5, 0.8], ["20vh", "-20vh"]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-center justify-center p-8"
      >
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-center text-white drop-shadow-2xl">
          Jane Doe.<br />
          <span className="text-gray-400">Creative Developer.</span>
        </h1>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-center justify-start p-8 md:p-32"
      >
        <h2 className="text-4xl md:text-6xl font-medium max-w-2xl text-white drop-shadow-xl">
          I build digital <span className="text-gray-300 italic">experiences.</span>
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-center justify-end p-8 md:p-32"
      >
        <h2 className="text-4xl md:text-6xl font-medium max-w-2xl text-right text-white drop-shadow-xl">
          Bridging design and <span className="font-light italic text-gray-300">engineering.</span>
        </h2>
      </motion.div>
    </div>
  );
}
