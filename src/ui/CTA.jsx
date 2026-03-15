import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";

const CTA = () => (
  <motion.div variants={fadeInUp} className="glass-card mx-auto mt-8 w-fit rounded-full border border-cyan-300/30 px-8 py-3 text-sm text-cyan-100 shadow-[0_0_30px_rgba(77,250,255,0.25)]">
    Start Free Trial
  </motion.div>
);

export default CTA;
