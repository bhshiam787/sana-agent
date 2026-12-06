# Applicant profile

Source of truth for the agent. Extracted from the industry CV on 2026-10-28 and updated from her
**academic CV** `CV_Tamanna_Zubairi_Sana.pdf` on 2026-12-06 (the CV now attached to emails; the old
one is kept as `Tamanna_Zubairi_Sana_CV_industry_2026-10.pdf`). Where they differ, the academic CV wins.
Every claim in an outreach email must be traceable to this file.

## Identity
- Name: Tamanna Zubairi Sana
- Email (sender): tamannazubairisana@gmail.com
- LinkedIn: https://www.linkedin.com/in/tamanna-zubairi-sana-4659b8219
- Phone: +8801830065078
- Based in: Chattogram, Bangladesh
- Languages: English, Bengali, Urdu, Hindi

## Target
- Level: **two separate tracks** (user 2026-10-28): (1) PhD via professor outreach, PhD-only emails;
  (2) **fully funded masters** (full tuition + living stipend) via scholarships / funded programmes,
  formal applications only, never mixed into PhD emails.
- Eligibility: **BSc only, no master's**. Direct PhD works mainly in the US and Canada (also some
  AU/UK/KR/SG); most European PhDs (FI, SE, NL, DE, CH, DK, NO) require a master's, so for Europe the
  funded-masters track is the route.
- Funding: full tuition + stipend/salary + health insurance required
- Countries: any
- Field (user, 2026-10-28): "mainly AI related, Python, machine learning, cyber security, data science,
  different models of AI".
- Focused direction: **secure and trustworthy machine learning** (see the research statement below).

## Research statement (DRAFT, proposed 2026-10-28; Tamanna to confirm or edit)
Writer: use this for the applicant's interests and framing. Use only the factual claims in the
Research section for evidence.

I want to do research on secure and trustworthy machine learning: AI systems that defend against
cyber threats while protecting the people whose data they learn from. My work so far comes from both
sides: detecting attacks with deep learning (a CNN-LSTM model for phishing detection, now under
review, and ongoing work on multilingual SMS spam), and protecting data during training (my
first-author systematic review of federated learning in IEEE Access, now cited 30 times). In a PhD I
would like to bring these together, for example by building detectors for phishing, fraud and
malicious content that can be trained across organisations without sharing raw data, that stay
robust when attackers adapt, and that can explain their decisions. I am also interested in the new
security problems that large language models create, such as AI-generated phishing and attacks on
LLM-based systems. My industry work running 150+ controlled A/B experiments has given me a habit of
rigorous, data-driven evaluation that I want to bring to this research.

Topic priority: (1) ML for cybersecurity (phishing, spam, fraud, intrusion, malware);
(2) privacy-preserving / federated learning; (3) adversarial robustness, explainable security ML;
(4) LLM security; (5) secondary: applied deep learning / data science, causal inference and
experimentation.

## Education
- BSc Computer Science & Engineering, East Delta University, 2017–2021, CGPA 3.81/4.00
- Scholarship Award for Academic Excellence, East Delta University
- IELTS 7.0 (2025)
- Training: Python with Data Science & Machine Learning (The Universe-IT); SQA and Cyber Security
  (IT Training BD)
- Coursera certificates: Data Analytics: Data, Data, Everywhere (Google); Python Data Structures and
  Programming for Everybody (University of Michigan); Blockchain Basics (University at Buffalo)
- Workshops: Arduino, Raspberry Pi & IoT; Fundamentals of Python; Graphics and UI Design

## Research (state status exactly — never upgrade "under review" or "in preparation")
Verified 2026-10-28 via Crossref/OpenAlex and her Google Scholar profile (34 citations, h-index 2,
i10-index 1; listed interests: Machine Learning, Deep Learning, Artificial Intelligence, IoT,
Cyber-Physical Systems). Google Scholar: https://scholar.google.com/citations?user=hF4wEE4AAAAJ
· ResearchGate: https://www.researchgate.net/profile/Tamanna-Sana

### Published
1. **Advancing Federated Learning: A Systematic Literature Review of Methods, Challenges, and
   Applications.** *IEEE Access* 13, 153817–153844, 2025. **First author** (T. Z. Sana, S. Abdulla, A. Nag, A. Das,
   M. M. Hassan, Z. Z. Fiza, A. Karim, S. R. R. Kabir). DOI 10.1109/ACCESS.2025.3605165.
   30 citations on Google Scholar by Oct 2026. Covers: recent FL advances and applications; combining FL with other
   ML approaches for performance, privacy preservation and scalability; scalability and resource
   constraints; the future use of FL across industries.
2. **Sorokh-Poth: A Balanced Bangladeshi Road Vehicle Image Dataset Integrated With a Detection
   System Based On Deep Convolutional Neural Networks.** *International Journal of Research
   Publications* 122(1), 134–148, 2023. 4 citations. **First author** (T. Z. Sana, S. Islam, N. Hasan, I. Ahmad).
   DOI 10.47119/ijrp1001221420234574. She built a balanced dataset of 9,809 annotated smartphone
   images of 10 Bangladeshi vehicle types (autorickshaw, CNG, lagoon, bus, truck, etc.) and a
   ResNet-50 classifier, evaluated with accuracy, precision, recall and F1.
3. **Deciphering Minds and Motion: A Unified Exploration of Brain Signal Decoding and Activity
   Recognition Through AI-driven Analysis.** Book chapter in *Brain Networks in Neuroscience:
   Personalization Unveiled Via Artificial Intelligence* (River Publishers / CRC Press), 2025.
   Fourth author (A. Rahman, A. Das, A. Nag, T. Z. Sana). DOI 10.1201/9788770047371-14.
   A review of ML for human activity recognition (vision and non-vision sensors) and brain signal
   decoding.

### What she can discuss in depth (read from the full IEEE Access paper, 2026-10-28)
- Method: PRISMA 2020 systematic review; 591,007 records from IEEE Xplore, SpringerLink,
  ScienceDirect and MDPI (2017–2024) screened down to 186 studies, plus 19 from backward and
  forward snowballing, giving 205 studies. Four research questions: state of the art and domains;
  FL combined with transfer, reinforcement and cryptographic learning; scaling bottlenecks;
  emerging domains and future work.
- Findings she can cite: healthcare is 25% of FL studies, IoT/IIoT 18%, blockchain 12%, smart cities
  10%, autonomous vehicles 8%, edge 7%, cybersecurity (intrusion/anomaly detection) 6%. Privacy
  preservation appears in 30% of studies, scalability in 25%, security in 18%.
- Topics the paper covers: FL for intrusion detection, anomaly detection, malware detection and
  fraud detection; blockchain-based FL; poisoning and membership-inference attacks; robust
  aggregation (Krum, trimmed mean, median) and its weakness under non-IID data and Sybil attacks;
  differential privacy, homomorphic encryption and SMPC trade-offs; non-IID data and
  personalization; vertical FL.
- Open gaps she named (good PhD hooks): poisoning-robust aggregation under realistic non-IID
  data; federated XAI for auditable, compliant FL; vertical FL for fraud and credit scoring;
  security in open FL environments; resource-aware FL on edge devices.
- References: `profile/papers/fl_review_references.json` (211 refs). If a professor wrote one of
  them, she can truthfully say she cited their work in her review.

### Network (warm contacts: never auto-emailed; Tamanna writes to them herself)
- **Shahab Abdulla**: Associate Professor, UniSQ College, University of Southern Queensland,
  Australia; co-author (corresponding). His bio in the paper: supervises 20+ PhD/MSc students,
  leads the Advanced Data Analytics Modeling Research Simulation Group, and "expressions of
  interest from potential higher degree applicants to study in his group are particularly
  welcome". **Highest-probability lead.**
- **Asif Karim**: research-active Lecturer, Charles Darwin University, Australia; co-author.
- **Md. Mehedi Hassan**: co-author, now on a fully funded PhD at the University of South Australia
  (since 2025). Ask him for advice or an introduction.
- **Anindya Nag** (Lecturer, NUBT Khulna) and **Ayontika Das**: co-authors on two papers; possible
  recommenders.

### Under review
- A Hybrid Model for Phishing Detection using Convolution Neural Network and Long Short-Term
  Memory — submitted to *PLOS ONE* (per CV; not yet found in indexes).

### In preparation
- An Efficient Framework for the Detection and Prevention of Phishing Attack Vulnerabilities using
  Machine Learning Approach
- Multilingual SMS Spam Detection Using Machine Learning Techniques
- A Novel Deep Learning Based Approach for Graduate Admission Prediction

### Recurring collaborators
Anindya Nag, Ayontika Das (both papers 1 and 3).

## Industry experience
- **Echologyx Ltd**, Chattogram, 2022–present. The academic CV lists one title, **E-commerce Manager
  (2022–present)**, covering CRO/experimentation and software QA. (The older industry CV split it as
  SQA Engineer L2 2022–2024, then E-Commerce Manager 2025–present.) In emails say "at Echologyx since
  2022" and describe the work; do not attach dates to a specific title.
  - CRO: designs and validates A/B and multivariate experiments, defines acceptance criteria and QA
    scenarios, behavioral analytics (Google Analytics, Microsoft Clarity, Hotjar), Shopify.
  - QA: functional, regression, cross-browser, performance and accessibility testing; automation and
    API testing (Selenium, Cypress, Postman, JMeter).
  - **150+ A/B and multivariate experiments** designed and validated (academic CV; the older CV said 50+).
- **HB-Jamil Group of Industries**, Chattogram: **IT Executive, 2021–2022**. IT support, user accounts and
  access permissions, supported cybersecurity, data backup and system recovery.

## Leadership & activities
- President and Coordinator, East Delta University Literary Club; Executive Member, EDU Computer Club.
- Youth Leadership Summit (BYLC, Dhaka); Youth for Future (Global Law Thinker Society).

## Skills
Python, C, MySQL; EDA, statistical analysis, data preprocessing, correlation analysis, hypothesis-driven
analysis, model evaluation; experimentation platforms (Kameleoon, AB Tasty, Convert, ABlyft); analytics
(GA, Clarity, Hotjar, Crazy Egg); testing (Selenium, Cypress, JUnit, TestNG, Postman, Newman, JMeter);
GitHub, Jira.

## Candidate research areas (ranked by evidence; she lists ML, DL, AI, IoT, Cyber-Physical Systems on Scholar)
1. Machine learning for cybersecurity (phishing, spam detection)
2. Federated / privacy-preserving learning
3. Applied deep learning / computer vision
4. Human-computer interaction, online experimentation, user behavior analytics
5. Brain signal decoding / activity recognition (BCI)

## Research interests as listed on her academic CV (2026-12-06)
AI and ML; deep learning and neural network architectures; cybersecurity and intelligent threat
detection; phishing and spam detection with ML; AI-driven activity recognition and brain signal
analysis; federated learning and privacy-preserving AI; data mining and predictive analytics; NLP and
multilingual text analysis; human-centered AI and behavioral analytics; pattern recognition.
Her CV summary: "Seeking PhD opportunities focused on AI, cybersecurity, data-driven systems, and
intelligent computing." This matches the focused direction above (secure and trustworthy ML);
NLP/multilingual text (SMS spam work) is a fair secondary angle.

## Known errors in the academic CV (tell Tamanna; do not copy into emails)
- Email is misspelled **tamannazubairisana@gmaii.com** (should be gmail.com). A professor who copies
  it from the CV will bounce. Fix before the live run.
- The IEEE Access review is listed under Published but still says "Submitted to IEEE Access"; it is
  published (2025, DOI 10.1109/ACCESS.2025.3605165).
- The book chapter has no venue or year (River Publishers / CRC Press, 2025).
- It has a photo; US/Canadian academic CVs usually leave it out.
