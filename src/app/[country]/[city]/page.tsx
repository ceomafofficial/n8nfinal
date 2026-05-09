import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { getCountryById, getAllCities } from "@/lib/data/countries";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { getBreadcrumbSchema, getInternationalGeoSchema } from "@/lib/schema";
import { ArrowRight, MapPin, CheckCircle2, Zap, Phone, Building2 } from "lucide-react";

interface CityPageProps {
    params: Promise<{ country: string; city: string }>;
}

export async function generateStaticParams() {
    const allCities = getAllCities();
    return allCities.map((city: any) => {
        let countrySlug = city.country_slug;
        if (countrySlug === 'united-states') countrySlug = 'usa';
        if (countrySlug === 'united-kingdom') countrySlug = 'uk';
        if (countrySlug === 'united-arab-emirates') countrySlug = 'uae';
        
        return {
            country: countrySlug,
            city: city.id,
        };
    });
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
    const { country: countryId, city: cityId } = await params;
    
    // Skip if it's one of the statically defined countries to avoid conflicts
    const staticCountries = ['usa', 'canada', 'netherlands', 'uae'];
    if (staticCountries.includes(countryId)) {
        // This is a bit tricky since Next.js might still call this.
        // But the static folder should take precedence.
    }

    const allCities = getAllCities();
    const city = allCities.find((c: any) => c.id === cityId);
    const country = getCountryById(countryId === 'usa' ? 'united-states' : countryId === 'uk' ? 'united-kingdom' : countryId === 'uae' ? 'united-arab-emirates' : countryId);

    if (!city || !country) return { title: "City Not Found" };

    return {
        title: `${city.name} n8n Automation Agency | #1 Workflow Specialists`,
        description: `Professional n8n automation and AI services in ${city.name}. We help ${city.name} businesses save 40+ hours per week with custom workflows. Free audit →`,
        keywords: [
            `n8n automation ${city.name}`,
            `n8n developer ${city.name}`,
            `automation agency ${city.name}`,
            `workflow automation ${city.name}`,
            `AI automation ${city.name}`,
        ],
        alternates: {
            canonical: `https://n8nera.tech/${countryId}/${cityId}/`,
        },
    };
}

export default async function DynamicCityPage({ params }: CityPageProps) {
    const { country: countryId, city: cityId } = await params;
    
    const allCities = getAllCities();
    const city = allCities.find((c: any) => c.id === cityId);
    const country = getCountryById(countryId === 'usa' ? 'united-states' : countryId === 'uk' ? 'united-kingdom' : countryId === 'uae' ? 'united-arab-emirates' : countryId);

    if (!city || !country) notFound();

    const popularServices = services.slice(0, 8);

    const geoSchema = getInternationalGeoSchema({
        cityName: city.name,
        citySlug: cityId,
        countryName: country.name,
        countryCode: country.code,
        countrySlug: countryId,
        services: popularServices.map(s => ({
            name: s.title,
            url: `https://n8nera.tech/services/${s.id}/`,
        })),
    });

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", url: "https://n8nera.tech" },
        { name: country.name, url: `https://n8nera.tech/${countryId}/` },
        { name: city.name, url: `https://n8nera.tech/${countryId}/${cityId}/` },
    ]);

    return (
        <div className="pt-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [geoSchema, breadcrumbSchema] }) }}
            />

            <section className="relative py-24 md:py-32 overflow-hidden bg-white">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection>
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-3 mb-4 text-[#4285F4]">
                                <MapPin className="w-6 h-6" />
                                <span className="font-medium">{city.name}, {country.name}</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
                                Professional n8n Automation in <span className="text-[#4285F4]">{city.name}</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Transform your {city.name} business with enterprise-grade n8n workflows and AI voice agents. 
                                We eliminate manual tasks and cut operational costs by up to 85%.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/contact" className="btn-primary">
                                    Book Free Audit in {city.name} <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link href="https://wa.me/923141603089" target="_blank" className="btn-secondary">
                                    <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
                                </Link>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* Services */}
            <section className="relative py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Automation Services for {city.name}</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {popularServices.map((service) => (
                            <Link key={service.id} href={`/services/${service.id}`} className="google-card p-6 bg-white hover:border-[#4285F4]/30 transition-all">
                                <Zap className="w-5 h-5 text-[#FBBC04] mb-4" />
                                <h3 className="font-semibold text-gray-900 mb-2">{service.shortTitle}</h3>
                                <p className="text-sm text-gray-500 mb-4">{service.description}</p>
                                <div className="text-sm text-[#4285F4] font-medium flex items-center gap-1">
                                    Learn more <ArrowRight className="w-4 h-4" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
