import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { caseStudies, getCaseStudyBySlug } from "../data";
import styles from "./CaseStudyDetail.module.css";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
    caseStudies.map((study) => ({ slug: study.slug }));

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const study = getCaseStudyBySlug(slug);
    if (!study) return { title: "Case Study Not Found | dmfIAM" };
    return {
        title: `${study.title} | dmfIAM Case Study`,
        description: study.excerpt,
    };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const study = getCaseStudyBySlug(slug);
    if (!study) notFound();

    const currentIndex = caseStudies.findIndex((s) => s.slug === study.slug);
    const next = caseStudies[(currentIndex + 1) % caseStudies.length];
    const Icon = study.icon;

    return (
        <>
            <PageHero
                title={study.title}
                subtitle={study.subtitle}
                badges={[{ icon: Icon, label: `Case Study ${study.number}` }]}
            />

            <Section style={{ padding: "5rem 0" }}>
                <Container>
                    <article className={styles.article}>
                        <Link href="/case-studies" className={styles.backLink}>
                            <ArrowLeft size={16} /> All case studies
                        </Link>

                        <section className={styles.block}>
                            <div className={styles.eyebrow}>
                                <span className={styles.eyebrowDivider} />
                                Client Overview
                            </div>
                            <p className={styles.blockText}>{study.clientOverview}</p>
                        </section>

                        <section className={styles.block}>
                            <h2 className={styles.blockHeading}>
                                <span className={styles.blockHeadingAccent} />
                                The Challenge
                            </h2>
                            <p className={styles.blockText}>{study.challenge.intro}</p>
                            <ul className={styles.list}>
                                {study.challenge.points.map((point, i) => (
                                    <li key={i} className={styles.listItem}>
                                        <span className={styles.listBullet} />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className={styles.outcomeCard}>
                                <div className={styles.outcomeLabel}>
                                    What this resulted in
                                </div>
                                <ul className={styles.list}>
                                    {study.challenge.outcome.map((point, i) => (
                                        <li key={i} className={styles.listItem}>
                                            <span className={styles.listBullet} />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        <section className={styles.block}>
                            <h2 className={styles.blockHeading}>
                                <span className={styles.blockHeadingAccent} />
                                The Solution
                            </h2>
                            <p className={styles.blockText}>{study.solution.intro}</p>

                            {study.solution.sections.map((section, i) => (
                                <div key={i}>
                                    <h3 className={styles.subHeading}>{section.title}</h3>
                                    {section.intro && (
                                        <p className={styles.blockText}>{section.intro}</p>
                                    )}
                                    <ul className={styles.list}>
                                        {section.points.map((point, j) => (
                                            <li key={j} className={styles.listItem}>
                                                <span className={styles.listBullet} />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </section>

                        <section className={styles.block}>
                            <h2 className={styles.blockHeading}>
                                <span className={styles.blockHeadingAccent} />
                                Results
                            </h2>
                            <ul className={styles.list}>
                                {study.results.map((result, i) => (
                                    <li key={i} className={styles.resultItem}>
                                        <CheckCircle2
                                            size={20}
                                            className={styles.resultIcon}
                                        />
                                        <span>{result}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.block}>
                            <h2 className={styles.blockHeading}>
                                <span className={styles.blockHeadingAccent} />
                                Key Takeaway
                            </h2>
                            <p className={styles.blockText}>{study.takeaway.intro}</p>
                            <div className={styles.takeawayCard}>
                                <div className={styles.takeawayRow}>
                                    <span className={styles.takeawayBadgeFrom}>From</span>
                                    <span className={styles.takeawayText}>
                                        {study.takeaway.from}
                                    </span>
                                </div>
                                <div className={styles.takeawayRow}>
                                    <span className={styles.takeawayBadgeTo}>To</span>
                                    <span className={styles.takeawayText}>
                                        {study.takeaway.to}
                                    </span>
                                </div>
                            </div>
                        </section>
                    </article>

                    <div className={styles.nextWrapper}>
                        <div className={styles.nextLabel}>Read next</div>
                        <Link
                            href={`/case-studies/${next.slug}`}
                            className={styles.nextLink}
                        >
                            <span className={styles.nextLinkTitle}>{next.title}</span>
                            <ArrowRight size={20} className={styles.nextLinkArrow} />
                        </Link>
                    </div>
                </Container>
            </Section>

            <Section grainy style={{ borderTop: "1px solid var(--border)" }}>
                <Container>
                    <div className={styles.ctaWrapper}>
                        <h2 className={styles.ctaTitle}>
                            Apply These Patterns to Your Organization
                        </h2>
                        <p className={styles.ctaSub}>
                            Talk to our team about scoping a deployment for your identity
                            landscape.
                        </p>
                        <a href="https://calendly.com" target="_blank" rel="noreferrer">
                            <Button size="lg">Book a Call</Button>
                        </a>
                    </div>
                </Container>
            </Section>
        </>
    );
}
