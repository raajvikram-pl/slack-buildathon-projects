# Slack Buildathon Projects – Salesforce × Handshake AI Skills Studio

Three hands-on automation projects built and tested inside a Slack Developer Sandbox as part of the **Slack Buildathon** on Handshake AI Skills Studio (December 2026).

---

## Projects

### 1. Compliment Bot – Custom Slack App
* **What it does:** Responds to the `/compliment` slash command in a channel with randomized positive messages via a live Google Apps Script webhook.
* **Key tech & security:** Google Apps Script, Webhooks, least-privilege OAuth scopes (`chat:write`, `commands` — no channel history read access).
* **Live Showcase:** [Compliment Bot on Handshake](https://app.joinhandshake.com/ai-showcase/projects/3979138)
* **Preview:**
  ![Compliment Bot](compliment-bot/compliment-bot.jpeg)

---

### 2. Intake Request Router – Slack Workflow
* **What it does:** Triggered by a link in `#general`, opens a Request Form asking *"What kind of request is this?"*, and routes submissions automatically:
  * **IT Help** → Posts to `#it-help`
  * **HR Question** → Sends a private DM directly to the owner
* **Key tech:** Slack Workflow Builder, conditional branching, automated notifications.
* **Live Showcase:** [Intake Request Router on Handshake](https://app.joinhandshake.com/ai-showcase/projects/3978406)
* **Preview:**
  ![Intake Request Router](intake-request-router/intake-router.jpeg)

---

### 3. My Chief of Staff – Daily Morning Briefing AI Skill
* **What it does:** A reusable Slackbot AI skill that pulls Slack activity (mentions, DMs, and threads waiting on a reply) plus to-dos and reminders into one scannable morning briefing.
* **Refinements:** Configured with a 48-hour look-back window, a custom motivational sign-off, and a footer flagging unconnected sources (Calendar, Email, Docs).
* **Live Showcase:** [My Chief of Staff on Handshake](https://app.joinhandshake.com/ai-showcase/projects/3979166)
* **Preview:**
  ![My Chief of Staff](my-chief-of-staff/morning-briefing.jpeg)

---

## Author
**Raajvikram PL**  
B.Tech Information Technology | PSNA College of Engineering and Technology
