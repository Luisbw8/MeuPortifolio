"use client";

import { motion } from "framer-motion";

interface RevealProps {
    children: React.ReactNode;
}

export default function Reveal({ children,

}: {
    children: React.ReactNode;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
                duration: 0.8,
                ease: "easeOut",
            }}
        >{children}
        </motion.div>
    )
}