'use client';

import Image from 'next/image';
import Reveal from '@/components/reveal';

export default function TeamPage() {
  const team = [
    {
      name: 'Mahlon Clottey',
      role: 'Project Lead',
      description:
        'Coordinates team for tech developments and strategic actions.',
      image: '/mah6.png',
      linkedin: 'https://www.linkedin.com/in/mahlon-clottey-3238912b1/',
    },
    {
      name: 'Fauziya Abdul Rahman',
      role: 'Small Business Entrepreneur Lead',
      description:
        'Provides advisory and informs on tech developments for business entrepreneurs.',
      image: '/fauzi6.png',
      linkedin: 'https://www.linkedin.com/in/fauziya-abdul-rahman-645371126',
    },
    {
      name: 'Kingsley Buabeng',
      role: 'AI Engineer',
      description:
        'Liaises with team to build and automate AI features for small businesses.',
      image: '/k.png',
      linkedin: 'https://www.linkedin.com/in/kingsley-buabeng-679355253/',
    },
    {
      name: 'Elizabeth Oduro',
      role: 'Business Development & Growth Lead',
      description:
        'Identifies opportunities and informs on growth avenues for small businesses.',
      image: '/liz.png',
      
    },
    {
      name: 'Emmanuel Kuta Essien',
      role: 'Business Analyst',
      description:
        'Provides approaches to business intelligence and data management for insight generation.',
      image: '/ek.png',
      linkedin: 'https://www.linkedin.com/in/emmanuel-kuta-essien-a00706215/',
    },
    {
      name: 'Freda Agyapomaa Boateng',
      role: 'STEM Architect',
      description:
        'Liaises with team for AI tools development, agents and recommendation systems efforts.',
      image: '/fre.png',
      linkedin: 'https://www.linkedin.com/in/freda-boateng-5a11ba40b/',
    },
  ];

  const advisors = [
    {
      name: 'Prof. Joseph Ofori-Dankwa',
      affiliation: 'H. R. Wickes Endowed Professor of International Business, SVSU',
      img: '/prof.png',    
    },
    {
      name: 'Dr. Patrick Essien',
      affiliation: 'Lecturer, University of Cape Coast & CEO, Molex Foundation Africa',
      img: '/es.png', 
    },
    {
      name: 'Ms. Abena Agyemang',
      affiliation: 'Beacons of Excellence Central Leadership Program',
      img: '/ab.png',    
    },
  ];

  const values = [
    {
      title: 'Rigorous Research',
      description:
        'We believe in evidence-based approaches. Every claim is validated through research and real-world testing.',
    },
    {
      title: 'User-Centric Design',
      description:
        'Our products are built for real small businesses. We spend time understanding actual user needs, not assumptions.',
    },
    {
      title: 'Open Collaboration',
      description:
        'We work openly with the research and business communities. Knowledge sharing accelerates progress for everyone.',
    },
    {
      title: 'Impact-Driven',
      description:
        'Our success is measured by the tangible benefits our work brings to small businesses across Africa.',
    },
  ];

  return (
    <main className="min-h-screen bg-background">

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Meet the{' '}
              <span className="text-primary">
                Team
              </span>
            </h1>
          </Reveal>

          <Reveal>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              A diverse group of researchers, engineers, and business experts
              dedicated to advancing AI for small business.
            </p>
          </Reveal>
        </div>
      </section>


      {/* =========================================================
          CORE TEAM
      ========================================================== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">

          <Reveal>
            <h2 className="text-3xl font-bold mb-16 text-center">
              Core Team
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {team.map((member, i) => (
              <Reveal key={member.name}>
                <article
                  className="
                    h-full
                    p-7
                    border border-border
                    rounded-2xl
                    bg-card/50
                    hover:bg-card
                    hover:border-primary/30
                    transition-all
                    duration-300
                    group
                  "
                >

                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <div
                      className="
                        relative
                        w-36
                        h-36
                        rounded-full
                        overflow-hidden
                        ring-4
                        ring-primary/10
                        group-hover:ring-primary/30
                        transition-all
                        duration-300
                      "
                    >
                      <Image
                        src={member.image}
                        alt={`${member.name} - ${member.role}`}
                        fill
                        sizes="144px"
                        className="
                          object-cover
                          object-top
                          transition-transform
                          duration-500
                          group-hover:scale-105
                        "
                      />
                    </div>
                  </div>


                  {/* Member Information */}
                  <div className="text-center">

                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {member.name}
                    </h3>

                    <p className="text-primary font-semibold text-sm mb-4">
                      {member.role}
                    </p>

                    <p className="text-sm leading-6 text-muted-foreground min-h-[72px]">
                      {member.description}
                    </p>

                  </div>


                  {/* LinkedIn */}
                  <div className="mt-6 pt-5 border-t border-border">

                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${member.name}'s LinkedIn profile`}
                      className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        w-full
                        px-4
                        py-2.5
                        text-sm
                        font-semibold
                        border
                        border-primary/30
                        text-primary
                        rounded-lg
                        hover:bg-primary
                        hover:text-primary-foreground
                        transition-all
                        duration-300
                      "
                    >
                      <span className="font-semibold">LinkedIn</span>
                    </a>

                  </div>

                </article>
              </Reveal>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================================
          ADVISORY BOARD
      ========================================================== */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="max-w-4xl mx-auto">

          <Reveal>
            <h2 className="text-3xl font-bold mb-12 text-center">
              Advisory Board
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">

            {advisors.map((advisor) => (
              <Reveal key={advisor.name}>

                <div
                  className="
                    p-6
                    border border-border
                    rounded-xl
                    bg-card
                    text-center
                    hover:border-primary/30
                    transition-all
                    duration-300
                  "
                >
                  <div className="mb-5 flex justify-center">
                    <div
                      className="
                        relative
                        w-32
                        h-32
                        rounded-full
                        overflow-hidden
                        ring-4
                        ring-primary/10
                        shadow-sm
                      "
                    >
                      <Image
                        src={advisor.img}
                        alt={`${advisor.name} - ${advisor.affiliation}`}
                        fill
                        sizes="128px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2">
                    {advisor.name}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-6">
                    {advisor.affiliation}
                  </p>

                </div>

              </Reveal>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================================
          CULTURE & VALUES
      ========================================================== */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">

          <Reveal>
            <h2 className="text-3xl font-bold mb-12 text-center">
              Our Culture
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">

            {values.map((value) => (
              <Reveal key={value.title}>

                <div
                  className="
                    p-6
                    border border-border
                    rounded-xl
                    bg-card/50
                    hover:bg-card
                    hover:border-primary/30
                    transition-all
                    duration-300
                  "
                >

                  <h3 className="text-lg font-bold text-primary mb-3">
                    {value.title}
                  </h3>

                  <p className="text-muted-foreground leading-7">
                    {value.description}
                  </p>

                </div>

              </Reveal>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================================
          JOIN US
      ========================================================== */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">

        <div className="max-w-4xl mx-auto text-center">

          <Reveal>
            <h2 className="text-3xl font-bold mb-6">
              Join the AISB Community
            </h2>
          </Reveal>

          <Reveal>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-8">
              Be part of a growing community exploring how AI can empower small businesses across Ghana and Africa. Connect with entrepreneurs, researchers, developers, and innovators to share ideas, solve real-world business challenges, and make AI more accessible to everyone.
            </p>
          </Reveal>

          <Reveal>
            <button
              className="
                px-8
                py-3
                bg-primary
                text-primary-foreground
                font-semibold
                rounded-lg
                hover:opacity-90
                transition-opacity
              "
            >
              View Open Positions
            </button>
          </Reveal>

        </div>

      </section>

    </main>
  );
}