
import SectionHeading from '../components/SectionHeading';
import { useSiteAssets } from '../context/SiteAssetsContext';

const AboutPage = () => {
  const { assets } = useSiteAssets();

  // MAIN TEAM
  const teamMembers = [
    {
      name: 'Rupesh Malla',
      role: 'Founder & CEO',
      desc: 'Designs refined 3D printed objects and packaging. Guides product strategy and sustainability vision.',
      photo:
        assets.teamRupesh?.url ||
        'https://res.cloudinary.com/jwoloh7i/image/upload/v1792061645/9d91420f-fdae-44a8-8310-8efd4bd85724.jpg',
    },
    {
      name: 'Ashika Kunwar',
      role: 'Co-founder',
      desc: 'Manages production, sourcing, and custom requests.',
      photo: '',
    },
    {
      name: 'Binod Sharma',
      role: 'Co-founder, Growth Lead & Technical Head',
      desc: 'Oversees technical development and growth initiatives.',
      photo:
        assets.teamBinod?.url ||
        'https://res.cloudinary.com/jwoloh7i/image/upload/v1792061511/Headphones_and_Plaid_Portrait.png',
    },
  ];

  // EXTENDED TEAM
  // Replace names and photo URLs with actual details.
  const additionalTeamMembers = [
    {
      name: 'Aakriti Lamsal',
      role: 'Design Lead',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968396/WhatsApp_Image_2026-11-29_at_21.09.00.jpg',
    },
    {
      name: 'Rosina Basnet',
      role: 'Finance and Commercial Lead',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968396/WhatsApp_Image_2026-11-29_at_21.13.47.jpg',
    },
    {
      name: 'CA Ram Bahadur Shahi',
      role: 'Financial and Business Advisor',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968394/WhatsApp_Image_2026-11-29_at_21.08.58.jpg',
    },
  ];

  const supporters = [
    {
      name: 'Government of Nepal',
      logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965222/Add_a_heading_1.png',
    },
    {
      name: 'Pokhara Metropolitan City',
      logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_2.png',
    },
    {
      name: 'KOICA',
      logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_3.png',
    },
    {
      name: 'UNDP',
      logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_4.png',
    },
  ];

  const collaboratingPartner = {
    name: 'Paschimanchal Campus',
    subtitle: 'Institute of Engineering, Tribhuvan University',
    logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795966245/Add_a_heading_5.png',
  };

  return (
    <div className="space-y-16">
      <SectionHeading
        eyebrow="About"
        title="From Plastic Waste to Possibilities"
        description="We turn plastic waste into premium filaments and beautiful 3D printed products for modern homes and businesses."
      />

      {/* ABOUT + MAIN TEAM */}
      <section className="grid items-start gap-8 rounded-[2rem] border border-stone-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT COLUMN */}
        <div className="space-y-8">

          {/* ABOUT REFORGEDX */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Who We Are
              </p>

              <p className="mt-3 text-lg leading-relaxed text-stone-600">
                ReforgedX is based in Pokhara, Nepal. We combine local
                material recovery with contemporary 3D printing to create
                products that feel premium and intentional.
              </p>
            </div>

            {/* MISSION, VISION, MATERIALS, TEAM */}
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  label: 'Mission',
                  value: 'Convert waste into valuable everyday products.',
                },
                {
                  label: 'Vision',
                  value:
                    'A circular design studio powered by ethical manufacturing.',
                },
                {
                  label: 'Materials',
                  value: 'PLA, ABS, and expanding responsibly.',
                },
                {
                  label: 'Team',
                  value:
                    'Designers, engineers, and sustainability advocates.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition-all duration-300 hover:border-amber-200 hover:bg-white"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                    {item.label}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* EXTENDED TEAM */}
          <div className="border-t border-stone-200 pt-7">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Beyond The Core Team
              </p>

              <h3 className="mt-2 text-2xl font-bold tracking-tight text-stone-900">
                Extended Team
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-500">
                The people supporting our design, financial planning,
                and business development.
              </p>
            </div>

            <div className="space-y-3">
              {additionalTeamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white hover:shadow-md"
                >
                  <div className="h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl bg-amber-50">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xl font-bold text-amber-700">
                        {member.name
                          .split(' ')
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-stone-900">
                      {member.name}
                    </h4>

                    <p className="mt-1 text-xs font-semibold uppercase leading-relaxed tracking-wide text-amber-700">
                      {member.role}
                    </p>
                  </div>

                  <span className="hidden text-xs font-semibold text-stone-300 sm:block">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - MAIN TEAM */}
        <div className="rounded-[1.75rem] bg-stone-50 p-5 sm:p-7">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              The People Behind ReforgedX
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
              Meet Our Team
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-stone-500">
              The core team driving our vision, operations, and innovation.
            </p>
          </div>

          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg sm:gap-5 sm:p-5"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-amber-50 sm:h-28 sm:w-28">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-amber-800">
                      {member.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">
                    Core Team · 0{index + 1}
                  </span>

                  <h3 className="mt-1 text-base font-bold text-stone-900 sm:text-lg">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-xs font-semibold uppercase leading-relaxed tracking-wide text-amber-700">
                    {member.role}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-stone-500 sm:text-sm">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

         
        </div>
      </section>

      {/* PRODUCT DEVELOPMENT TEAM */}
      <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_0.85fr]">

          {/* LEFT - TITLE */}
          <div className="py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              Innovation & Creativity
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Product Development Team
            </h2>

            <div className="mt-5 h-1 w-14 rounded-full bg-amber-600" />
          </div>

          {/* RIGHT - SINGLE PHOTO */}
          <div className="overflow-hidden rounded-3xl bg-stone-100">
            <img
              src="https://res.cloudinary.com/jwoloh7i/image/upload/v1795966678/WhatsApp_Image_2026-11-29_at_21.12.27.jpg"
              alt="Product development workspace"
              className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* SUPPORTED BY */}
      <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white px-6 py-12 shadow-sm sm:px-10">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            Our Supporting Partners
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Supported By
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-stone-500">
            We are grateful for the support and collaboration of organizations
            that encourage our vision and mission.
          </p>

          <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-amber-600" />
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {supporters.map((supporter) => (
            <div
              key={supporter.name}
              className="flex min-h-[150px] flex-col items-center justify-center gap-4 rounded-2xl border border-stone-100 bg-stone-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-amber-200 hover:bg-white hover:shadow-lg"
            >
              <img
                src={supporter.logo}
                alt={`${supporter.name} logo`}
                className="h-16 w-full object-contain"
                loading="lazy"
              />

              <h3 className="text-sm font-semibold leading-snug text-stone-800">
                {supporter.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* COLLABORATING PARTNER */}
      <section className="overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-50 px-6 py-12 sm:px-10">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            Academic Collaboration
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Collaborating Partner
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-stone-500">
            Proud to collaborate with an academic institution that supports
            innovation, engineering, and sustainable development.
          </p>

          <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-amber-600" />
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="group flex flex-col items-center gap-6 rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg sm:flex-row sm:text-left sm:p-10">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-stone-50 p-3">
              <img
                src={collaboratingPartner.logo}
                alt={`${collaboratingPartner.name} logo`}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Academic Collaborator
              </p>

              <h3 className="mt-2 text-xl font-bold text-stone-900 sm:text-2xl">
                {collaboratingPartner.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-500">
                {collaboratingPartner.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
