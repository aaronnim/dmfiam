import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { caseStudies } from "./data";
import styles from "./CaseStudies.module.css";

export const metadata: Metadata = {
    title: "Case Studies | dmfIAM",
    description:
        "Real-world deployments of dmfIAM as a central Identity Provider — from JML automation to RBAC governance.",
};

export default function CaseStudiesPage() {
    return (
        <>
            <PageHero
                title="Case Studies"
                subtitle="How organizations move from fragmented identity to a centrally governed IdP with dmfIAM."
            />

            <Section className="bg-muted-base" style={{ padding: "6rem 0" }}>
                <Container>
                    <div className={styles.grid}>
                        {caseStudies.map((study) => {
                            const Icon = study.icon;
                            return (
                                <Link
                                    key={study.slug}
                                    href={`/case-studies/${study.slug}`}
                                    className={styles.card}
                                >
                                    <div className={styles.cardHeader}>
                                        <Icon size={32} className={styles.cardIcon} />
                                        <span className={styles.cardNumber}>
                                            Case Study {study.number}
                                        </span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{study.title}</h3>
                                    <p className={styles.cardSubtitle}>{study.excerpt}</p>
                                    <div className={styles.cardFooter}>
                                        <span className={styles.cardMeta}>
                                            {study.readTime}
                                        </span>
                                        <span className={styles.cardLink}>
                                            Read story <ArrowRight size={16} />
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </Container>
            </Section>

            <Section grainy style={{ borderTop: "1px solid var(--border)" }}>
                <Container>
                    <div className={styles.ctaWrapper}>
                        <h2 className={styles.ctaTitle}>Want a Story Like These?</h2>
                        <p className={styles.ctaSub}>
                            We&apos;ll walk you through a deployment scoped to your
                            organization&apos;s identity landscape.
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
