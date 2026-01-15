import Image from 'next/image'
import { FiArrowDown } from 'react-icons/fi'
import { RiCalendar2Line } from 'react-icons/ri'

export default function Home() {
    return (
        <div className="min-h-screen bg-[#141414] text-white">
            <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16">
                {/* Header pill */}
                <div className="relative mb-10">
                    <div className="absolute -inset-6 rounded-full bg-emerald-400/15 blur-2xl" />
                    <div className="relative flex items-center gap-4 rounded-full bg-white px-7 py-4 text-[18px] font-extrabold tracking-wide text-neutral-900 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
                        <div className="flex h-11 w-11 items-center justify-center">
                            <Image
                                src="/images/bulle.png"
                                alt="Icon"
                                width={44}
                                height={44}
                                priority
                            />
                        </div>
                        <div className="uppercase font-black">
                            CRÉER UN SITE WEB{' '}
                            <span className="underline underline-offset-5">
                                VRAIMENT
                            </span>{' '}
                            UNIQUE
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-center text-[44px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[64px]">
                    Votre <span className="text-emerald-300">site</span> doit
                    donner envie de{' '}
                    <span className="text-emerald-300">rester</span>, pas de{' '}
                    <div className="line-through contents decoration-[#1c1c1c]">
                        <span className="text-emerald-300 line-through decoration-[#1c1c1c]">
                            revenir
                        </span>{' '}
                        <span className="line-through decoration-[#1c1c1c]">
                            en
                        </span>{' '}
                        <span className="text-emerald-300 line-through decoration-[#1c1c1c]">
                            arrière
                        </span>
                        .
                    </div>
                </h1>

                {/* Subtitle */}
                <p className="mt-10 max-w-3xl text-center text-[16px] leading-7 text-white/75 sm:text-[18px] font-semibold">
                    <span className="text-white/85">
                        Design moderne, SEO solide, Suivi complet
                    </span>{' '}
                    :
                    <br />
                    on construit un site qui retient vos visiteurs et vous
                    apporte des résultats.
                </p>

                {/* CTAs */}
                <div className="relative mt-14 flex flex-col items-center gap-4 sm:flex-row">
                    <a
                        href="#"
                        className="relative inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-emerald-500 px-8 text-[18px] font-extrabold text-neutral-900 shadow-[0_18px_50px_rgba(16,185,129,0.25)] transition hover:bg-emerald-400 w-full"
                    >
                        <RiCalendar2Line className="text-[22px]" />
                        Prendre RDV
                    </a>

                    <a
                        href="#"
                        className="inline-flex h-14 items-center justify-center gap-3 rounded-xl border border-emerald-400/60 bg-transparent px-8 text-[16px] font-bold text-emerald-200 transition hover:bg-emerald-400/10"
                    >
                        Découvrir nos projets
                        <FiArrowDown className="text-[20px]" />
                    </a>

                    {/* Un p'tit click */}
                    <div className="pointer-events-none absolute -bottom-10 -left-20 hidden sm:block max-w-50 max-h-37.5 w-full h-full">
                        <Image
                            src="/images/un-ptit-click.png"
                            alt="Un p'tit click"
                            layout="fill"
                            className="object-contain"
                        />
                    </div>
                </div>
            </main>
        </div>
    )
}
