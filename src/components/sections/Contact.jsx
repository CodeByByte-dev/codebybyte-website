import React from 'react'
import { Mail, MapPin, Github, Linkedin, Dribbble, MessageSquare } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'
import FadeIn from './../animations/FadeIn'
import { BsBehance, BsTwitterX, BsReddit } from 'react-icons/bs'
import { useTranslation } from 'react-i18next'

const Contato = () => {
  const { t } = useTranslation()

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: BsTwitterX,
    behance: BsBehance,
    dribbble: Dribbble,
    reddit: BsReddit,
  }

  return (
    <section id="contact" className="relative py-20 bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium tracking-wide uppercase">
                {t('contact.badge')}
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto">
              {t('contact.title')}
            </h2>

            <p className="text-lg text-white/60 max-w-xl mx-auto">{t('contact.subtitle')}</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn delay={100}>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">{t('contact.info.title')}</h3>

              <p className="text-white/60 leading-relaxed text-justify mb-8">
                {t('contact.info.desc')}
              </p>

              <div className="space-y-4">
                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-linear-to-br from-primary/20 to-primary/20 border border-primary/30 rounded-xl">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-white/60 mb-1">{t('contact.info.emailLabel')}</p>

                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-white hover:text-[#A8FF8D] transition-colors font-medium"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-linear-to-br from-primary/20 to-primary/20 border border-primary/30 rounded-xl">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-white/60 mb-1">
                        {t('contact.info.locationLabel')}
                      </p>

                      <p className="text-white font-medium">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <p className="text-sm text-white mb-4">{t('contact.social.title')}</p>

              <div className="flex gap-4 flex-wrap">
                {Object.entries(SOCIAL_LINKS)
                  .slice(0, 5)
                  .map(([platform, url]) => {
                    const Icon = socialIcons[platform]

                    return Icon ? (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 group"
                        aria-label={t('contact.social.aria', { platform })}
                      >
                        <Icon className="w-6 h-6 text-white/60 group-hover:text-primary transition-colors" />
                      </a>
                    ) : null
                  })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Contato
