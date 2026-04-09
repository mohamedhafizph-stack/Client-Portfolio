import nodemailer from 'nodemailer';

export const getHomePage = (req, res) => {
    const client = {
        name: "Saleeq Vattaparambil Sidheek",
        title: "Senior Internal Auditor",
        location: "Doha, Qatar",
        email: "saliqsalu@gmail.com",
        phone: "+974 7022 4002",
        summary: "Results-driven Internal Auditor with over 10 years of experience in risk assessment, tax compliance, and financial auditing.",
        skills: ["Internal & External Auditing", "Risk Management", "IFRS & GAAP", "Tax Advisory", "Data Analytics"],
        stats: [
            { label: "Experience", value: "10+ Yrs" },
            { label: "Audits Led", value: "120+" },
            { label: "Compliance Rate", value: "+25%" }
        ]
    };
    res.render('index', { client });
};
export const getExperience = async (req, res) => {
    try {
        
        const experiences = [
            {
                role: "Internal Auditor",
                company: "Qatar Pharma for Pharmaceutical Industries",
                location: "Doha, Qatar",
                duration: "Jan 2024 — Present",
                isCurrent: true,
                description: "Managing end-to-end audits for 20+ functional departments. Focused on IFRS compliance and operational risk management.",
                highlights: [
                    "Improved operational efficiency by 25% through control remediation",
                    "Designed risk-based audit plans for manufacturing and supply chain",
                    "Liaised with external auditors for year-end certifications"
                ]
            },
            {
                role: "Senior Audit Consultant",
                company: "Abdulrahman Al-Nabit Chartered Accountants",
                location: "Doha, Qatar",
                duration: "Feb 2020 — Dec 2023",
                isCurrent: false,
                description: "Led external and internal audit engagements for a diverse portfolio of clients across Qatar.",
                highlights: [
                    "Specialized in financial statement analysis and fraud detection",
                    "Managed a team of junior auditors for large-scale corporate audits"
                ]
            },
            {
                role: "Account Administrator",
                company: "Nawab Stirling Limited",
                location: "Stirling, Scotland, UK",
                duration: "Sep 2015 — Dec 2016",
                isCurrent: false,
                description: "Handled financial administration and UK tax compliance for a regional business entity.",
                highlights: [
                    "Managed payroll and VAT documentation",
                    "Performed complex bank reconciliations and financial reporting"
                ]
            }
        ];

        // Render the separate experience page
        res.render('experience', { 
            title: 'Work Experience',
            path: '/experience', // Used for active link styling in nav
            experiences: experiences,
            clientName: 'Saleeq Sidheek'
        });

    } catch (error) {
        console.error("Error loading experience page:", error);
        res.status(500).send("Internal Server Error");
    }
};

export const getQualifications = (req, res) => {
    const qualifications = [
        {
            title: "MSc International Accounting & Finance",
            institution: "University of Stirling",
            location: "Scotland, UK",
            duration: "2022 - 2023",
            level: "Post Graduate",
            description: "Advanced study of global financial markets, IFRS standards, and corporate governance.",
            isHighlight: true
        },
        {
            title: "Bachelor of Commerce",
            institution: "University of Calicut",
            location: "Kerala, India",
            duration: "2018 - 2021",
            level: "Undergraduate",
            description: "Foundation in accounting principles, business law, and economic theory.",
            isHighlight: false
        }
    ];

    res.render('qualifications', {
        title: 'Qualifications | Saleeq Sidheek',
        path: '/qualifications', // Used to set the 'active' class in the navbar
        qualifications: qualifications
    });
};
export const getProjects = (req, res) => {
    const projects = [
        {
            name: "Budgeting and Forecasting",
            client: "Alchemy Project",
            location: "Doha, Qatar",
            duration: "Sep 2022 – Apr 2023",
            description: "Managed strategic financial analysis and projections to optimize liquidity and operational growth.",
            highlights: [
                "Compiled monthly cash flow, P&L, and balance sheet statements.",
                "Presented monthly forecast reviews to upper management.",
                "Led weekly meetings providing business units with month-end projections.",
                "Managed AP/AR based on aging analysis to improve cash flow."
            ],
            metrics: ["Financial Modeling", "Variance Analysis", "Risk Assessment"],
            isCurrent: false 
        }
        // Add more projects here following the same structure
    ];

    res.render('projects', {
        title: 'Projects | Saleeq Sidheek',
        path: '/projects',
        projects: projects
    });
};

export const getContact = (req,res)=>{
res.render('contact', { title: 'Contact | Saleeq Sidheek', path: '/contact' });
};

export const postContact = async (req, res) => {
    const { name, email, subject, message } = req.body;

    // 1. Create the transporter (Using Gmail as an example)
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS // Get this from Google Account > Security > App Passwords
        }
    });

    // 2. Setup email data
    const mailOptions = {
        from: `"${name}" <${email}>`,
        to: 'mh3312711@gmail.com', 
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        text: `You have a new message from ${name} (${email}):\n\n${message}`,
        html: `
            <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
                <h2 style="color: #3b82f6;">New Portfolio Inquiry</h2>
                <p><strong>From:</strong> ${name} (${email})</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <hr style="border: 0; border-top: 1px solid #eee;" />
                <p style="white-space: pre-wrap;">${message}</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: "Message sent successfully!" });
    } catch (error) {
        console.error("Email Error:", error);
        res.status(500).json({ success: false, message: "Failed to send message." });
    }
};

const Controller = {getHomePage,getExperience,getQualifications,getProjects,getContact,postContact}

export default Controller