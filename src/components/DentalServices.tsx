import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import Reveal from './Reveal'
import { assetUrl, primaryServices, secondaryTreatments } from '../data/site'

/**
 * Supporting treatments section: appears after "Show Us Where It Hurts"
 * and before "Care for every smile", with all options visible at once.
 */
export function SupportingTreatments() {
  return (
    <section id="supporting-treatments" className="page-container scroll-mt-24 pb-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> MORE WAYS WE CARE
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-.04em] text-[#1d4035] sm:text-4xl">
            Supporting treatments.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-7 text-[#71877e]">
          Every plan is tailored — explore all everyday and restorative dental services at a glance.
        </p>
      </div>

      {/* All 5 supporting treatments visible at once in a balanced static grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {secondaryTreatments.map((item, index) => {
          const spanClass =
            index < 3
              ? 'lg:col-span-2'
              : index === 4
                ? 'sm:col-span-2 lg:col-span-3'
                : 'lg:col-span-3'

          return (
            <Reveal key={item.name} delay={index * 55} className={`h-full ${spanClass}`}>
              <article className="secondary-service group">
                <span className="secondary-service-icon" aria-hidden="true">
                  <img
                    src={assetUrl(`images/${item.icon}`)}
                    alt=""
                    loading="lazy"
                  />
                </span>
                <div className="secondary-service-body">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>
                <a
                  href="#appointment"
                  className="secondary-service-link"
                  aria-label={`Enquire about ${item.name}`}
                >
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

/**
 * Primary headline services ("Care for every smile").
 */
export default function DentalServices() {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-3">
      {primaryServices.map((service, index) => (
        <Reveal key={service.id} delay={index * 90} className="h-full">
          <article className="service-card h-full" data-tone={service.id}>
            <div className="service-card-head">
              <span className="service-card-index">0{index + 1}</span>
              <span className="service-card-icon" aria-hidden="true">
                <img
                  src={assetUrl(`images/${service.icon}`)}
                  alt=""
                  loading="lazy"
                />
              </span>
            </div>

            <h3 className="service-card-title">{service.title}</h3>
            <p className="service-card-copy">{service.description}</p>

            <ul className="service-card-list">
              {service.items.map((item) => (
                <li key={item}>
                  <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a href="#appointment" className="service-card-cta">
              Book a consultation
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
