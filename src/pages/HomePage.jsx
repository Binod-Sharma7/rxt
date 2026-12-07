
import { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  ArrowRight,
  Leaf,
  Recycle,
  Factory,
  FlaskConical,
  PackageCheck,
  Users,
  Lightbulb,
  Sparkles,
  Star,
  Droplets,
  Boxes,
  GraduationCap,
  Wrench,
  Sprout,
  ChevronRight,
  Globe2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import StateCard from '../components/StateCard';

import {
  getApprovedReviews,
  getCategories,
  getProducts,
} from '../services/api';

const CLOUDINARY_HERO_URL =
  'https://res.cloudinary.com/jwoloh7i/image/upload/v1792060180/hero.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const processSteps = [
  {
    number: '01',
    title: 'Waste Collection',
    description:
      'Collecting post-consumer plastic waste through local communities, collection partners, and suppliers.',
    icon: Recycle,
  },
  {
    number: '02',
    title: 'Sorting & Preparation',
    description:
      'Separating PET, ABS, PP, and HDPE plastics according to their material types and quality.',
    icon: Boxes,
  },
  {
    number: '03',
    title: 'Cleaning & Processing',
    description:
      'Cleaning, drying, shredding, and preparing plastic materials for the recycling process.',
    icon: Droplets,
  },
  {
    number: '04',
    title: 'Filament Production',
    description:
      'Transforming processed plastic materials into recycled 3D printing filament through extrusion.',
    icon: Factory,
  },
  {
    number: '05',
    title: 'Quality Testing',
    description:
      'Testing filament diameter, consistency, strength, and printability for reliable applications.',
    icon: FlaskConical,
  },
  {
    number: '06',
    title: 'Additive Manufacturing',
    description:
      'Using recycled filament to manufacture customized products, prototypes, and functional components.',
    icon: PackageCheck,
  },
];

const impactItems = [
  {
    title: 'Material Recovery',
    description:
      'Recovering and preparing discarded plastic for renewed use in manufacturing.',
    icon: Recycle,
  },
  {
    title: 'Local Manufacturing',
    description:
      'Developing product and material solutions through recycling and additive manufacturing.',
    icon: Users,
  },
  {
    title: 'Skills & Opportunity',
    description:
      'Building pathways to learn about material recovery, engineering, and 3D printing.',
    icon: GraduationCap,
  },
];

const materialItems = [
  {
    symbol: 'rPET',
    title: 'Recycled PET',
    description: 'From post-consumer plastic bottles.',
  },
  {
    symbol: 'rABS',
    title: 'Recycled ABS',
    description: 'From selected ABS-based plastic and electronic waste.',
  },
  {
    symbol: 'rPP',
    title: 'Recycled PP',
    description: 'From polypropylene packaging and containers.',
  },
  {
    symbol: 'rHDPE',
    title: 'Recycled HDPE',
    description: 'From high-density polyethylene packaging.',
  },
];

const serviceItems = [
  {
    title: 'Product Prototyping',
    description:
      'Turning concepts and engineering ideas into physical prototypes.',
    icon: Lightbulb,
  },
  {
    title: 'Custom Product Development',
    description:
      'Developing personalized products through digital design and 3D printing.',
    icon: Wrench,
  },
  {
    title: 'Sustainable Manufacturing',
    description:
      'Creating useful products through recycled materials and additive manufacturing.',
    icon: Factory,
  },
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productsError, setProductsError] = useState('');

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');

  // Fetch products and categories
  useEffect(() => {
    let isMounted = true;

    Promise.all([
      getProducts({ sort: 'popularity' }),
      getCategories(),
    ])
      .then(([productsResponse, categoriesResponse]) => {
        if (!isMounted) return;

        setProducts(
          (productsResponse.data || [])
            .filter((product) => product.featured === true)
            .slice(0, 4)
        );

        setCategories(categoriesResponse.data || []);
        setProductsError('');
      })
      .catch(() => {
        if (!isMounted) return;

        setProducts([]);
        setProductsError(
          'Could not load featured products right now.'
        );
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch approved customer reviews
  useEffect(() => {
    let isMounted = true;

    getApprovedReviews()
      .then((response) => {
        if (!isMounted) return;

        setReviews(response.data || []);
        setReviewsError('');
      })
      .catch((fetchError) => {
        if (!isMounted) return;

        setReviews([]);
        setReviewsError(
          fetchError.message || 'Could not load customer reviews.'
        );
      })
      .finally(() => {
        if (isMounted) setReviewsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-16 pb-8 sm:space-y-20">

      {/* =====================================================
          01. HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden rounded-[2rem] bg-stone-950 text-white">

        <div className="relative grid items-center gap-12 px-7 py-14 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-20">

          {/* Hero content */}
          <Motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
              <Sprout size={16} />
              Building a Circular Future
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">
              ReforgedX Technologies
            </p>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Rethink.
              <span className="block text-lime-400">
                Recycle.
              </span>
              Recreate.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone-300">
              Transforming plastic waste into sustainable technology.
              We combine recycling, material innovation, and 3D printing
              to create a smarter and more sustainable future.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/products"
                className="brand-btn brand-btn-primary"
              >
                Explore Our Products
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-medium text-white transition hover:bg-white/10"
              >
                Discover Our Mission
              </Link>

            </div>

            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-7 text-sm text-stone-300">

              <span className="flex items-center gap-2">
                <Recycle size={17} className="text-emerald-400" />
                Circular Manufacturing
              </span>

              <span className="flex items-center gap-2">
                <Leaf size={17} className="text-emerald-400" />
                Sustainable Innovation
              </span>

            </div>
          </Motion.div>

          {/* Hero image */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-stone-900">

              <img
                src={CLOUDINARY_HERO_URL}
                alt="ReforgedX sustainable manufacturing and 3D printing"
                className="h-[350px] w-full object-cover sm:h-[440px] lg:h-[510px]"
                loading="eager"
                fetchPriority="high"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <Recycle size={23} />
                  </div>

                  <div>
                    <p className="font-semibold text-white">
                      Waste into Value
                    </p>
                    <p className="text-sm text-stone-300">
                      Engineering a sustainable tomorrow
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-3 rounded-2xl border border-stone-200 bg-white p-4 text-stone-900 shadow-lg sm:-left-8 sm:p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Leaf size={22} />
                </div>

                <div>
                  <p className="text-2xl font-bold">
                    Recycled PET
                  </p>
                  <p className="text-xs text-stone-500">
                    3D printing filament
                  </p>
                </div>

              </div>

            </div>

          </Motion.div>

        </div>

        {/* Bottom strip */}
        <div className="relative grid grid-cols-2 border-t border-white/10 bg-white/[0.03] sm:grid-cols-4">

          {[
            'Recycling',
            'Upcycling',
            '3D Printing',
            'Circular Economy',
          ].map((item) => (
            <div
              key={item}
              className="border-b border-white/10 px-4 py-5 text-center text-sm font-medium text-stone-300 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              {item}
            </div>
          ))}

        </div>

      </section>


      {/* =====================================================
          02. WHO WE ARE
      ===================================================== */}

      <section className="grid items-center gap-12 lg:grid-cols-2">

        <div>

          <SectionHeading
            eyebrow="Who We Are"
            title="Technology with a purpose beyond manufacturing."
            description="ReforgedX Technologies is a sustainable manufacturing startup focused on transforming plastic waste into valuable materials and innovative products."
          />

          <p className="mt-6 leading-relaxed text-stone-600">
            We bring together recycling, upcycling, digital fabrication,
            and additive manufacturing to build a localized circular
            production ecosystem.
          </p>

          <p className="mt-4 leading-relaxed text-stone-600">
            By turning discarded plastics into recycled 3D printing
            materials, we aim to make sustainable manufacturing more
            accessible to students, makers, innovators, and industries
            across Nepal.
          </p>

          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-700 transition hover:gap-3"
          >
            Learn More About Us
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-3xl bg-emerald-950 p-7 text-white sm:p-9">

            <Recycle size={30} className="text-emerald-400" />

            <h3 className="mt-6 text-xl font-semibold">
              Recycling
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Recovering value from discarded plastic materials.
            </p>

          </div>

          <div className="mt-10 rounded-3xl bg-stone-100 p-7 sm:p-9">

            <Factory size={30} className="text-emerald-700" />

            <h3 className="mt-6 text-xl font-semibold text-stone-900">
              Manufacturing
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Creating products through advanced additive manufacturing.
            </p>

          </div>

          <div className="rounded-3xl bg-stone-100 p-7 sm:p-9">

            <Lightbulb size={30} className="text-emerald-700" />

            <h3 className="mt-6 text-xl font-semibold text-stone-900">
              Innovation
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Developing new materials and sustainable solutions.
            </p>

          </div>

          <div className="-mt-10 rounded-3xl bg-emerald-500 p-7 text-white sm:p-9">

            <Globe2 size={30} />

            <h3 className="mt-6 text-xl font-semibold">
              Circularity
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-emerald-50">
              Keeping valuable materials in productive use.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          03. THE PROBLEM
      ===================================================== */}

      <section className="overflow-hidden rounded-[2rem] bg-stone-100 p-6 sm:p-8 lg:p-14">

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">

          <div>

            <SectionHeading
              eyebrow="Why We Exist"
              title="Plastic waste is a challenge. We see an opportunity."
              description="Nepal generates recyclable plastic waste, yet much of its potential remains underutilized. At the same time, many 3D printing users depend on imported materials."
            />

            <p className="mt-6 leading-relaxed text-stone-600">
              We believe these two challenges can be addressed together.
              Instead of allowing valuable plastic materials to go to
              waste, we transform them into resources for engineering,
              creativity, and sustainable manufacturing.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-700"
            >
              Our Approach
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-2xl bg-white p-6 shadow-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <Recycle size={25} />
              </div>

              <h3 className="mt-5 font-semibold text-stone-900">
                Plastic Waste
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Valuable recyclable plastics remain underutilized or
                enter waste disposal systems.
              </p>

            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-100 text-emerald-800">
                <Boxes size={25} />
              </div>

              <h3 className="mt-5 font-semibold text-stone-900">
                Imported Materials
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Dependence on imported filament increases material
                costs for local users.
              </p>

            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm sm:col-span-2">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Sparkles size={25} />
                </div>

                <div>
                  <h3 className="font-semibold text-stone-900">
                    Our Solution
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-stone-600">
                    Local recycling, recycled filament production,
                    and customized additive manufacturing.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          04. OUR TECHNOLOGY
      ===================================================== */}

      <section className="space-y-10 rounded-3xl border border-stone-200 bg-white p-5 sm:p-7 lg:p-10">

        <SectionHeading
          eyebrow="Our Technology"
          title="From discarded plastic to innovative products."
          description="We integrate recycling and additive manufacturing into one circular production process, giving discarded materials a new purpose."
          center
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group relative rounded-3xl border border-stone-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="text-3xl font-bold text-stone-100">
                    {step.number}
                  </span>

                </div>

                <h3 className="mt-7 text-xl font-semibold text-stone-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>

                {index !== processSteps.length - 1 && (
                  <div className="absolute -bottom-3 right-6 z-10 hidden rounded-full border border-stone-200 bg-white p-1 text-emerald-600 lg:block">
                    <ChevronRight size={16} />
                  </div>
                )}

              </Motion.div>
            );
          })}

        </div>

        <div className="rounded-3xl bg-emerald-950 p-8 text-white lg:p-10">

          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Our Manufacturing Philosophy
              </p>

              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Nothing valuable should go to waste.
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300">
                By combining material recovery, engineering,
                and digital fabrication, we create a pathway
                from waste to sustainable value.
              </p>

            </div>

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-400">
              <Recycle size={42} />
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05. MATERIAL INNOVATION
      ===================================================== */}

      <section className="space-y-8 rounded-3xl bg-stone-100 p-5 sm:p-7 lg:p-10">

        <SectionHeading
          eyebrow="Material Innovation"
          title="Turning different plastics into new possibilities."
          description="Our material development approach focuses on recovering and processing different plastic waste streams for recycled manufacturing applications."
          center
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {materialItems.map((material) => (
            <div
              key={material.symbol}
              className="rounded-3xl border border-stone-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-800">
                {material.symbol}
              </div>

              <h3 className="mt-6 font-semibold text-stone-900">
                {material.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {material.description}
              </p>

            </div>
          ))}

        </div>

        <p className="text-center text-xs text-stone-500">
          Material availability and production applications may vary
          depending on processing and quality validation.
        </p>

      </section>


      {/* =====================================================
          06. ENVIRONMENTAL & SOCIAL IMPACT
      ===================================================== */}

      <section className="relative overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14">

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
              <Leaf size={30} />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Our Environmental Impact
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Building a cleaner future, one material at a time.
            </h2>

            <p className="mt-5 leading-relaxed text-stone-300">
              Our mission goes beyond manufacturing. We aim to reduce
              plastic waste, promote responsible resource utilization,
              and create meaningful opportunities through green innovation.
            </p>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {impactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-center sm:p-7"
                >

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    {item.description}
                  </p>

                </Motion.div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          07. FEATURED PRODUCTS
      ===================================================== */}

      <section className="space-y-8 rounded-3xl border border-stone-200 bg-white p-3 sm:p-7 lg:p-10">

        <SectionHeading
          eyebrow="Featured Collections"
          title="Discover what we create."
          description="Explore our featured collection of thoughtfully designed products made through creative manufacturing."
          center
        />

        {loading ? (
          <p className="text-center text-stone-600">
            Loading products...
          </p>
        ) : productsError ? (
          <StateCard
            tone="error"
            title="Unable to load featured products"
            description={productsError}
          />
        ) : products.length === 0 ? (
          <StateCard
            title="No featured products yet"
            description="Featured products will appear here when the admin selects them."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product.id || product._id}
                product={product}
              />
            ))}

          </div>
        )}

        <div className="text-center">

          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-7 py-3 font-semibold text-stone-800 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            Explore All Products
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* =====================================================
          08. CATEGORIES
      ===================================================== */}

      <section className="space-y-8">

        <SectionHeading
          eyebrow="Explore by Category"
          title="Find something made for you."
          description="Discover our different collections and explore products that match your interests."
          center
        />

        {categories.length === 0 ? (
          <StateCard
            title="No categories available"
            description="Product categories will appear here when they become available."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">

            {categories.map((category) => (
              <CategoryCard
                key={category.id || category._id}
                category={category}
              />
            ))}

          </div>
        )}

      </section>


      {/* =====================================================
          09. SERVICES
      ===================================================== */}

      <section className="rounded-3xl bg-stone-100 p-6 sm:p-8 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div>
            <SectionHeading
              eyebrow="Our Services"
              title="Ideas into reality through engineering."
              description="We support creators, students, innovators, and businesses with practical product development and manufacturing solutions."
            />
            <Link to="/custom-order" className="brand-btn brand-btn-primary mt-7">
              Discuss your project <ArrowRight size={18} />
            </Link>
          </div>
          <div className="space-y-3">
            {serviceItems.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">Service 0{index + 1}</p>
                    <h3 className="mt-1 font-semibold text-stone-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{service.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      {/* =====================================================
          10. CUSTOMER REVIEWS
      ===================================================== */}

      <section className="space-y-8 rounded-3xl border border-stone-200 bg-stone-100 p-5 sm:p-7 lg:p-10">

        <SectionHeading
          eyebrow="Customer Experiences"
          title="Experiences that inspire us to do better."
          description="We value every customer and every opportunity to create something meaningful."
          center
        />

        {reviewsLoading && (
          <p className="text-center text-stone-600">
            Loading customer reviews...
          </p>
        )}

        {reviewsError && (
          <StateCard
            tone="error"
            title="Unable to load customer reviews"
            description={reviewsError}
          />
        )}

        {!reviewsLoading && !reviewsError && reviews.length === 0 && (
          <StateCard
            title="No customer reviews yet"
            description="Approved customer reviews will appear here soon."
          />
        )}

        {!reviewsLoading && !reviewsError && reviews.length > 0 && (
          <div className="grid gap-6 md:grid-cols-3">

            {reviews.map((review) => (
              <div
                key={review.id || review._id}
                className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm"
              >

                <div className="flex gap-1 text-emerald-700">

                  {Array.from({
                    length: Math.max(
                      0,
                      Math.min(5, Number(review.rating) || 0)
                    ),
                  }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill="currentColor"
                    />
                  ))}

                </div>

                {(review.description || review.title) ? (
                  <p className="mt-5 leading-relaxed text-stone-600">
                    “{review.description || review.title}”
                  </p>
                ) : null}

                {review.customerName ? (
                  <p className="mt-6 font-semibold text-stone-900">
                    {review.customerName}
                  </p>
                ) : null}

              </div>
            ))}

          </div>
        )}

      </section>


      {/* =====================================================
          11. FINAL CTA
      ===================================================== */}

      <section className="relative overflow-hidden rounded-[2rem] bg-stone-950 px-8 py-14 text-white lg:px-14 lg:py-16">

        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              <Leaf size={17} />
              Be Part of the Change
            </div>

            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              Let's create something meaningful together.
            </h2>

            <p className="mt-5 leading-relaxed text-stone-300">
              Whether you are looking for customized products,
              engineering prototypes, sustainable materials,
              or collaboration opportunities, we would love
              to connect with you.
            </p>

          </div>

          <div className="flex shrink-0 flex-wrap gap-4">

            <Link to="/contact" className="brand-btn brand-btn-primary">
              Connect With Us
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/custom-order"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-medium text-white transition hover:bg-white/10"
            >
              Custom Orders
            </Link>

          </div>

        </div>

        <div className="relative mt-12 border-t border-white/10 pt-7">

          <p className="text-center text-sm font-medium tracking-[0.15em] text-stone-400">
            RETHINK. RECYCLE. RECREATE.
          </p>

        </div>

      </section>

    </div>
  );
};

export default HomePage;
