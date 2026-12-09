import { useState } from "react"
import { motion } from "motion/react"
import { ABOUT } from "@/data/about"
import { revealFromCenter } from "@/lib/motion"
import ContactModal from "@/components/ui/ContactModal"
import SocialLink from "@/components/ui/SocialLink"
import BrazilStripes from "@/components/ui/BrazilStripes"

const SocialsCard = ({ index }: { index: number }) => {
    const [contactOpen, setContactOpen] = useState(false)

    return (
        <motion.div {...revealFromCenter(index)} className="card flex flex-col p-6">
            <div className="mb-auto flex items-center justify-between">
                <h3 className="text-lg">Redes</h3>
                <BrazilStripes />
            </div>

            <div className="mt-4 flex flex-col gap-2">
                {ABOUT.socials.map((social) =>
                    "opensContact" in social ? (
                        <SocialLink key={social.name} name={social.name} icon={social.icon} onClick={() => setContactOpen(true)} />
                    ) : (
                        <SocialLink key={social.name} name={social.name} icon={social.icon} href={social.href} />
                    ),
                )}
            </div>

            {/* Modal de contato */}
            <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
        </motion.div>
    )
}

export default SocialsCard
