# Google Cloud Skills Boost, Arcade & Google Developer Badges Guide

How to earn verifiable Google Cloud Skill Badges, unlock Google Cloud Arcade swag/goodies, build your Google Developer Profile, and actually retain real cloud engineering skills.

---

## 1. Google Cloud Skills / Skills Boost (`skills.google`)

Google Skills (`https://www.skills.google`, formerly `cloudskillsboost.google`) is the official hands-on learning platform for Google Cloud.

### How It Works
- **Hands-on Labs**: Spin up temporary, real Google Cloud console/CLI environments to complete guided tasks.
- **Courses / Quests**: Sequences of labs around a topic (e.g., Cloud Run, Kubernetes, BigQuery, Vertex AI).
- **Skill Badges**: Earned by completing a quest **plus a timed Challenge Lab** (no step-by-step instructions — you solve real tasks on your own). Skill Badges are verifiable credentials you can share publicly and add to LinkedIn.

### Setup Steps
1. Sign up at `https://www.skills.google`.
2. Go to **Profile -> Settings** and enable **Make profile public**.
3. Save your public profile URL — you will need it for Google Cloud Arcade point tracking and LinkedIn verification.
4. When you earn a Skill Badge, click **Share -> Add to LinkedIn (Licenses & Certifications)** with the public badge URL as the Credential URL.

---

## 2. Google Cloud Arcade (`go.skills.google/arcade`)

Google Cloud Arcade is the gamified learning program on Google Skills where completing labs, trivia, and skill badges earns **Arcade Points** that can be redeemed for **Google Cloud goodies/swag**.

### How Arcade Works (2026–2027 Rules)
- **Seasonal Cohorts**: Full-year season (e.g., 2026 ran `Jan 15 – Dec 31, 2026`), plus mid-year **Arcade Facilitator Program** cohorts (`https://rsvp.withgoogle.com/events/arcade-facilitator`) for bonus milestone points.
- **Point Sources**:
  - **Arcade Games** (Level 1 / Level 2 / Level 3 themed lab games — `1` Arcade Point per game badge)
  - **Skill Badges** (`2` Skill Badges = `1` Arcade Point)
  - **Trivia & Facilitator Milestones** (extra Bonus Points, typically `+5` to `+35`)
- **2026–2027 Swag / Goodies Tiers** (old `Novice` tier retired):
  - **Trooper:** `50–74` pts
  - **Ranger:** `75–94` pts
  - **Champion:** `95–119` pts
  - **Legend:** **`120+` pts** *(capped at the first ~2,500 players via the Waterfall System — overflow rolls into Champion)*.
  - *Important*: Exact season dates, point thresholds, eligible badges, and swag catalogs change each season — always check `https://go.skills.google/arcade` for live rules.

---

## 3. Google Developer Program (`developers.google.com/profile`)

Alongside Cloud Skills Boost, build an official **Google Developer Profile**:
1. Create your profile at `https://developers.google.com/profile`.
2. Link your interests (Cloud, AI/ML, Web, Android, Firebase).
3. Complete learning **Pathways** across Google technologies (e.g., Gemini API, Firebase, Android, Web, Google Cloud) to collect official **Google Developer Badges** directly on your public profile.
4. Add your Google Developer Profile link to your GitHub README and LinkedIn Featured section.

---

## 4. Recommended Beginner-to-Pro Skill Badge Order

Follow this sequence so your cloud skills build logically instead of jumping randomly into advanced labs:

### Phase 1: Foundations (Month 1 — Holiday Sprint)
1. **Google Cloud Computing Foundations** (Cloud Computing Fundamentals, Infrastructure, Networking & Security, Data/ML/AI)
2. **Prepare Data for ML APIs on Google Cloud** or **Prompt Design in Vertex AI** (introduces modern GenAI workflows)
3. **Build a Website on Google Cloud** / **Cloud Storage & IAM basics**

### Phase 2: Core Cloud Engineering (Months 2–3)
4. **Build Infrastructure with Terraform on Google Cloud**
5. **Develop Serverless Applications on Cloud Run** (directly powers Project #3!)
6. **Set Up an App Dev Environment on Google Cloud**
7. **Implement Load Balancing on Compute Engine** & **Build a Secure Google Cloud Network**
8. **Manage Kubernetes in Google Cloud** (GKE fundamentals)

### Phase 3: Data, AI & Certification Track (Months 4–6)
9. **Insights from Data with BigQuery**
10. **Build Real World AI Applications with Gemini and Imagen** / **Develop GenAI Apps with Gemini and Streamlit**
11. **Certification Path**:
    - *Optional warm-up*: **Cloud Digital Leader** (great high-level business + cloud overview).
    - *High-signal technical target*: **Associate Cloud Engineer (ACE)** — proves you can deploy, monitor, and manage real workloads on GCP.

---

## 5. How to Actually Learn (Not Just Click Through Labs)

Clicking copy-paste commands for badges without understanding them gets exposed immediately in interviews. For every lab you do:
- Keep a small markdown note of **3 things**:
  1. What problem the service solves (e.g., Cloud Run vs Compute Engine vs GKE).
  2. The key `gcloud` CLI commands you ran (`gcloud run deploy`, `gcloud builds submit`, `gcloud iam ...`).
  3. One failure/IAM/networking gotcha you noticed.
- Do the **Challenge Labs** without looking up leaked solutions first — struggle for 15–20 minutes, read the official docs, and earn the badge legitimately.
