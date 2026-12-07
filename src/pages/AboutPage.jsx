import { ArrowRight, Boxes, Factory, Lightbulb, Recycle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { useSiteAssets } from '../context/SiteAssetsContext';

const AboutPage = () => {
  const { assets } = useSiteAssets();

  const teamMembers = [
    {
      name: 'Rupesh Malla',
      role: 'Founder & CEO',
      description: 'Designs refined 3D printed objects and packaging. Guides product strategy and sustainability vision.',
      photo: assets.teamRupesh?.url || 'https://res.cloudinary.com/jwoloh7i/image/upload/v1792061645/9d91420f-fdae-44a8-8310-8efd4bd85724.jpg'
    },
    {
      name: 'Ashika Kunwar',
      role: 'Co-founder',
      description: 'Manages production, sourcing, and custom requests.',
      photo: ''
    },
    {
      name: 'Binod Sharma',
      role: 'Co-founder, Growth Lead & Technical Head',
      description: 'Oversees technical development and growth initiatives.',
      photo: assets.teamBinod?.url || 'https://res.cloudinary.com/jwoloh7i/image/upload/v1792061511/Headphones_and_Plaid_Portrait.png'
    }
  ];

  const extendedTeam = [
    {
      name: 'Aakriti Lamsal',
      role: 'Design Lead',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968396/WhatsApp_Image_2026-11-29_at_21.09.00.jpg'
    },
    {
      name: 'Rosina Basnet',
      role: 'Finance and Commercial Lead',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968396/WhatsApp_Image_2026-11-29_at_21.13.47.jpg'
    },
    {
      name: 'CA Ram Bahadur Shahi',
      role: 'Financial and Business Advisor',
      photo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795968394/WhatsApp_Image_2026-11-29_at_21.08.58.jpg'
    }
  ];

  const supporters = [
    { name: 'Government of Nepal', logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965222/Add_a_heading_1.png' },
    { name: 'Pokhara Metropolitan City', logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_2.png' },
    { name: 'KOICA', logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_3.png' },
    { name: 'UNDP', logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795965221/Add_a_heading_4.png' }
  ];

  const partner = {
    name: 'Paschimanchal Campus',
    subtitle: 'Institute of Engineering, Tribhuvan University',
    logo: 'https://res.cloudinary.com/jwoloh7i/image/upload/v1795966245/Add_a_heading_5.png'
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      <PageHeader
        eyebrow="About ReforgedX"
        title="Engineering a second life for materials."
        description="Based in Pokhara, Nepal, ReforgedX combines plastic recovery, material innovation, and 3D printing to create useful products with a lighter footprint."
      />

      <section className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Who we are</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">
            A sustainable technology company, built around circular design.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600">
            We bring together local material recovery, product development, and contemporary additive manufacturing. Our work connects recycled materials with practical design and digital fabrication.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            ReforgedX is developing recycled 3D printing materials and customized products for people who want to make, prototype, and manufacture more thoughtfully.
          </p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:gap-3">
            Get to know our work <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: 'Our mission', value: 'Convert plastic waste into valuable everyday products.' },
            { label: 'Our vision', value: 'A circular design studio powered by ethical manufacturing.' },
            { label: 'Our materials', value: 'PLA, ABS, and expanding responsibly.' },
            { label: 'Our approach', value: 'Design, engineering, and sustainability working together.' }
          ].map((item) => (
            <article key={item.label} className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">{item.label}</p>
              <p className="mt-3 text-sm leading-6 text-stone-700">{item.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-stone-900 p-6 text-white sm:p-9 lg:p-12">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: <Recycle size={22} />, title: 'Recover', text: 'Giving selected plastic waste a path back into productive use.' },
            { icon: <Boxes size={22} />, title: 'Re-engineer', text: 'Preparing and developing materials for additive manufacturing.' },
            { icon: <Factory size={22} />, title: 'Create', text: 'Turning designs into functional, customized 3D-printed products.' }
          ].map(({ icon, title, text }, index) => (
            <article key={title} className="border-t border-white/15 pt-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                  {icon}
                </span>
                <span className="text-sm font-medium text-stone-400">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-300">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="The people behind the work"
          title="Meet the ReforgedX team."
          description="The team brings together product design, production, technical development, and business experience."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
              <div className="aspect-[4/3] bg-stone-100">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-4xl font-semibold text-emerald-800">
                    {member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-stone-900">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-stone-600">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {extendedTeam.map((member) => (
            <article key={member.name} className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4">
              <img src={member.photo} alt={member.name} loading="lazy" className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-stone-900">{member.name}</h3>
                <p className="mt-1 text-xs leading-5 text-stone-600">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-8 rounded-3xl border border-stone-200 bg-white p-5 sm:p-8 lg:grid-cols-2 lg:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Product development</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Ideas shaped by design and engineering.</h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Our product development team works across creative design, prototyping, and digital fabrication.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-stone-100">
          <img
            src="https://res.cloudinary.com/jwoloh7i/image/upload/v1795966678/WhatsApp_Image_2026-11-29_at_21.12.27.jpg"
            alt="ReforgedX product development workspace"
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Supporters"
          title="Organizations supporting our work."
          description="We are grateful for the support and collaboration of organizations that encourage our vision and mission."
          center
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {supporters.map((supporter) => (
            <article key={supporter.name} className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 text-center">
              <img src={supporter.logo} alt={`${supporter.name} logo`} loading="lazy" className="h-14 w-full object-contain" />
              <h3 className="text-sm font-medium text-stone-700">{supporter.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 rounded-3xl border border-stone-200 bg-stone-100 p-6 text-center sm:p-8 md:flex-row md:text-left">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-3">
          <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" className="h-full w-full object-contain" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Academic collaboration</p>
          <h2 className="mt-2 text-xl font-semibold text-stone-900">{partner.name}</h2>
          <p className="mt-1 text-sm text-stone-600">{partner.subtitle}</p>
        </div>
        <Lightbulb className="hidden text-emerald-700 md:block" size={26} />
      </section>

      <section className="flex flex-col gap-6 rounded-3xl bg-emerald-950 p-7 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Work with us</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Bring a product idea to life.</h2>
        </div>
        <Link to="/custom-order" className="brand-btn bg-white text-stone-900 hover:bg-emerald-100">
          Start a custom order <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
};

export default AboutPage;
