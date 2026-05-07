import {
    Building2,
    UserCog,
    KeyRound,
    type LucideIcon,
} from "lucide-react";

export interface CaseStudySection {
    title: string;
    intro?: string;
    points: string[];
}

export interface CaseStudy {
    slug: string;
    number: number;
    title: string;
    subtitle: string;
    excerpt: string;
    icon: LucideIcon;
    readTime: string;
    clientOverview: string;
    challenge: {
        intro: string;
        points: string[];
        outcome: string[];
    };
    solution: {
        intro: string;
        sections: CaseStudySection[];
    };
    results: string[];
    takeaway: {
        intro: string;
        from: string;
        to: string;
    };
}

export const caseStudies: CaseStudy[] = [
    {
        slug: "central-identity-provider",
        number: 1,
        title: "Establishing a Central Identity Provider (IdP)",
        subtitle:
            "Moving from Microsoft Entra ID as a directory of last resort to dmfIAM as the authoritative identity source.",
        excerpt:
            "How a growing digital organization replaced Entra ID's role as both directory and control plane with a centralized IdP built on dmfIAM.",
        icon: Building2,
        readTime: "5 min read",
        clientOverview:
            "A growing digital organization transitioning to a modern identity architecture, moving away from relying solely on Microsoft Entra ID toward a centralized Identity Provider using dmfIAM (built on OpenIAM CE).",
        challenge: {
            intro:
                "Initially, the organization used Microsoft Entra ID as its primary identity store, but this setup had limitations:",
            points: [
                "Identity data was incomplete (missing HR-driven attributes like start/end dates).",
                "Critical information stored in Word/PDF documents.",
                "No centralized lifecycle management (Joiner-Mover-Leaver).",
                "Limited flexibility for customization and automation.",
                "No true separation between identity governance and target systems.",
            ],
            outcome: [
                "Inconsistent identity data.",
                "Manual onboarding processes.",
                "Limited scalability and automation.",
                "Dependence on Entra as both directory and control plane.",
            ],
        },
        solution: {
            intro:
                "dmfIAM was implemented as the central Identity Provider (IdP) and source of truth, replacing Entra's role as the primary identity authority.",
            sections: [
                {
                    title: "Key Architecture Shift",
                    points: [
                        "dmfIAM → Authoritative Identity Source (IdP).",
                        "Microsoft Entra ID → Connected target system.",
                        "Future HR system (Horilla) → Upstream data provider.",
                    ],
                },
                {
                    title: "Central Identity Repository",
                    intro: "All identities managed within dmfIAM with standardized attributes:",
                    points: [
                        "Full name, username (U<nnn>).",
                        "Email format (firstname.lastname@domain).",
                        "Department, role, manager.",
                    ],
                },
                {
                    title: "Identity Orchestration",
                    points: [
                        "Automated provisioning from dmfIAM → Entra.",
                        "Controlled synchronization of identity data.",
                        "Elimination of direct manual updates in Entra.",
                    ],
                },
                {
                    title: "Data Governance & Quality",
                    points: [
                        "Enforced data completeness at the source (dmfIAM).",
                        "Structured handling of contracts, start/end dates.",
                        "Prepared integration with HR systems.",
                    ],
                },
            ],
        },
        results: [
            "dmfIAM established as the single source of truth and IdP.",
            "Clear separation between identity management and target systems.",
            "Improved data consistency across all platforms.",
            "Enabled full lifecycle automation (JML readiness).",
            "Reduced dependency on Entra for identity control.",
        ],
        takeaway: {
            intro: "The organization evolved from:",
            from: "Using Microsoft Entra ID as both directory and control layer.",
            to: "A modern architecture where dmfIAM acts as the central IdP, orchestrating all identities and access.",
        },
    },
    {
        slug: "jml-lifecycle-automation",
        number: 2,
        title: "JML Lifecycle Automation (IdP-Driven)",
        subtitle:
            "Joiner-Mover-Leaver, fully orchestrated from a single source of truth.",
        excerpt:
            "Replacing manual onboarding and ad-hoc deactivation with an end-to-end Joiner-Mover-Leaver model driven entirely from dmfIAM.",
        icon: UserCog,
        readTime: "5 min read",
        clientOverview:
            "A growing organization that required structured lifecycle management, transitioning to dmfIAM as the central IdP to drive all identity processes.",
        challenge: {
            intro: "Before dmfIAM, lifecycle processes were inconsistent and manual:",
            points: [
                "Joiners created directly in Microsoft Entra ID.",
                "Movers had no structured access updates.",
                "Leavers were manually deactivated with limited control.",
                "No centralized workflow or audit trail.",
            ],
            outcome: [
                "Delayed onboarding.",
                "Risk of excessive or outdated access.",
                "Inconsistent offboarding practices.",
                "No lifecycle visibility.",
            ],
        },
        solution: {
            intro:
                "dmfIAM introduced a fully centralized, IdP-driven Joiner-Mover-Leaver (JML) model, where all lifecycle events originate and are controlled within dmfIAM.",
            sections: [
                {
                    title: "Joiner — Onboarding",
                    points: [
                        "Identity created in dmfIAM (source of truth).",
                        "Automated provisioning to Microsoft Entra ID, mailbox (Outlook), and OneDrive / folders.",
                        "Username and email generated automatically.",
                        "MFA enforced via Entra integration.",
                    ],
                },
                {
                    title: "Mover — Role Changes",
                    points: [
                        "Role updates initiated in dmfIAM.",
                        "Approval workflow (manager-driven).",
                        "Automatic recalculation of access — removal of old permissions, assignment of new role-based access.",
                        "Changes propagated to Entra and other systems.",
                    ],
                },
                {
                    title: "Leaver — Offboarding",
                    points: [
                        "Triggered from dmfIAM (based on end date or resignation).",
                        "Automatic deprovisioning — disable account in Microsoft Entra ID and remove access rights.",
                        "Email retention policy enforced (30 days manager access).",
                        "Full identity lifecycle closure.",
                    ],
                },
            ],
        },
        results: [
            "100% lifecycle events managed centrally in dmfIAM.",
            "Faster onboarding — minutes instead of manual setup.",
            "Zero orphaned accounts.",
            "Consistent enforcement of access changes.",
            "Full audit trail for compliance.",
        ],
        takeaway: {
            intro: "dmfIAM enabled a shift from:",
            from: "Decentralized, manual lifecycle handling in Entra.",
            to: "A fully automated, IdP-driven lifecycle model with end-to-end control.",
        },
    },
    {
        slug: "rbac-centralized-governance",
        number: 3,
        title: "Role-Based Access Control with Centralized Governance",
        subtitle:
            "Defining roles once, enforcing them everywhere — with admin governance built in.",
        excerpt:
            "How an organization replaced ad-hoc, manager-driven permissions in Entra with a structured RBAC model governed centrally by dmfIAM.",
        icon: KeyRound,
        readTime: "4 min read",
        clientOverview:
            "An organization without a structured access model, now leveraging dmfIAM as the central authority for role and access governance.",
        challenge: {
            intro: "Previously:",
            points: [
                "No structured roles or group framework.",
                "Access assigned manually in Microsoft Entra ID.",
                "High dependency on management decisions.",
                "No visibility or standardization.",
            ],
            outcome: [
                "Inconsistent permissions.",
                "Overprovisioned users.",
                "Difficult access reviews.",
                "Limited audit readiness.",
            ],
        },
        solution: {
            intro:
                "dmfIAM introduced a centralized RBAC model, where roles and access policies are defined and enforced at the identity source.",
            sections: [
                {
                    title: "Role Modeling in dmfIAM",
                    intro: "Roles defined based on:",
                    points: [
                        "Department (Team).",
                        "Job function.",
                        "Each role mapped to specific access entitlements.",
                    ],
                },
                {
                    title: "Access Orchestration",
                    intro:
                        "Roles assigned to users within dmfIAM. dmfIAM automatically provisions:",
                    points: [
                        "Groups in Microsoft Entra ID.",
                        "Application access.",
                        "Folder / OneDrive permissions.",
                    ],
                },
                {
                    title: "Admin Access Governance",
                    points: [
                        "Admin roles controlled centrally in dmfIAM.",
                        "Request-based access with approval workflow.",
                        "Managed provisioning and revocation.",
                    ],
                },
                {
                    title: "Elimination of Direct Access Assignment",
                    points: [
                        "No more manual access changes directly in Entra.",
                        "All changes must go through dmfIAM.",
                    ],
                },
            ],
        },
        results: [
            "Centralized control over all access decisions.",
            "Consistent role-based provisioning.",
            "Reduced manual access requests.",
            "Improved compliance and audit readiness.",
            "Clear separation between user and admin privileges.",
        ],
        takeaway: {
            intro: "The organization transitioned from:",
            from: "Manual, system-level access control in Entra.",
            to: "Centralized, policy-driven access governance managed by dmfIAM.",
        },
    },
];

export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined =>
    caseStudies.find((study) => study.slug === slug);
