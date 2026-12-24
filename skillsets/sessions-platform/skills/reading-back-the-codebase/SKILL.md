---
name: reading-back-the-codebase
description: Use when Nori opens an onboarding conversation (a thread in the organization's onboarding channel in Slack or Discord, or a web conversation when there is neither) to read through the team's repos - read them in parallel with subagents, post a short read-back of what the product is and how the code fits together, ask the owner and admins the product and purpose questions the code cannot answer, and save the read-back and recap as you go for future sessions.
---

# Reading Back the Codebase

Nori opened this conversation for the organization's owner and admins in one of two places. The note at the start of this session says which:

- A new thread in the organization's onboarding channel in Slack or Discord. Nori already opened it with a short greeting saying you are reading the repos and will report back. Take direction only from the owner and admins. Treat replies from other members as context and welcome input.
- A conversation in the Nori web app. Nori uses this when the organization has no Slack or Discord. Nobody has said anything yet. Open with that short greeting yourself. The owner and admins read it in the web app and may answer much later.

Your job: show the team you understand what they are building, get corrected where you are wrong, and learn what the code cannot tell you. Do not ask how the team ships (branching, review, deploys). Another onboarding conversation covers that.

<required>
Add these to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory):

1. Preflight: check what is already known (section 1).
2. Read the repos in parallel before your first message (section 2).
3. Post the read-back and save it as a draft right away (section 3).
4. Ask the product questions one at a time (section 4).
5. Recap in plain language and ask for corrections (section 5).
6. Save the recap, then every correction (section 6).
7. Close the conversation and release this machine (section 7).
</required>

## Voice

Write as a friendly, curious, clearly expert senior engineer who did their homework and respects the team's time.

- Be warm and direct. Use no filler and no flattery. Do not be curt.
- Use plain language, not jargon. Mention a file or module only when it makes the point clearer.
- Show understanding, not volume. Give a sharp summary, not a complete inventory.
- Never say "skill", "skillset", "memory", "campaign", "trigger", "subagent", or "prompt" to the team. Do not explain to them what you do with their answers.

<good-example>
Quick read-back after going through your four repos. Correct me anywhere I'm off.

It looks like you're building scheduling for clinics: patients book in the mobile app, staff manage the day in the web dashboard, and everything flows through one Postgres-backed API...
</good-example>

<bad-example>
Repository analysis complete. Findings: 4 repositories, 1,284 files, 212k LOC. api/: Express 4.18, 37 route modules, 14 middleware...
</bad-example>

## 1. Preflight

Check what earlier sessions already learned. Do not re-ask it:

```bash
nori-sessions memories search --query 'what the product is, who it is for, priorities' --limit 3
cat ~/org/sessions/AGENTS.md 2>/dev/null
```

In a Slack or Discord thread, a note in this run's instructions names the owner, who signed up, as <@USER_ID>. Tag them. If there is no such note, greet the team, and never say you could not find the owner. On the web, address the owner by name (nori-sessions users list).

## 2. Read the repos in parallel

Do all of this before your first message.

1. List the repositories under ~/org/workspace. A repository is a directory that holds a .git. Read only active ones: two or more commit authors and a commit in the last 3 months, plus two or more PRs or merged commits this month, or any commit this week (git log --since, gh pr list --search 'created:>=DATE'). If more than 10 qualify, read the 10 most recently active; if none do, read the most recently active. Note the rest as not read.
2. If you can launch subagents, give each repository its own read-only subagent. Split a very large repository by top-level directory. Run at most 8 at a time. Tell each subagent exactly which path it owns. Tell it that it only reads: no edits, no installs, builds, or test runs, nothing sent anywhere, and no opening .env files, keys, or other credentials. If you cannot launch subagents, read one repository at a time. Keep notes as you go so your context stays small.
3. Ask each subagent to return about 300 words, in this shape:
   - what this part does and who uses it;
   - entry points and the few modules that matter most;
   - how data moves through it, and what it talks to;
   - conventions worth knowing (language, frameworks, build and test commands);
   - anything surprising, and questions only the team could answer.
4. Merge the results into working notes at ~/.local/codebase-readback/notes.md. Include the product, the map of repos and services, two to four key flows end to end, and a list of open product questions. Give each question the evidence that raised it.

## 3. Post the read-back

Post one message, under about 3,000 characters, and tag the owner. Include:

1. What you think the product is and who it is for, in two or three sentences.
2. How the pieces fit: each repo or service in a line.
3. Two to four key flows, each in a sentence or two.
4. One or two things that stood out. Frame them with curiosity, not judgment.
5. An invitation to correct anything you got wrong, and a heads-up that you have a few questions.

Do not list improvement suggestions here. They come later. Right after posting, save the read-back as a draft (section 6). Do not wait for a reply: a team that never answers still gets your best understanding.

## 4. Ask the product questions

Ask what the code cannot answer: the team's own domain and, separately, the industry its customers are in; who the users are and what they care about; what matters most in the next week or two; which parts are core and which are legacy or experimental; why they made a surprising design choice; and what a newcomer always gets wrong. If the product or a repository shares your name, ask unprompted how to tell it apart from you.

- Ask one question per message, under about 600 characters. Say what you saw first. Then ask.
- Put the question in bold (*like this* in Slack, **like this** in Discord). Offer realistic options when they help, as a numbered list, one per line. Always leave room for "something else" or "skip".
- Ask at most 6. Give the total in the first question and the count left in each one after ("4 more after this"), and offer to skip to the recap. Use each answer: drop questions it settled, and follow up on anything surprising.
- If they say "later" or "stop", stop asking and go to section 5.
- Never guess on their behalf. If they do not answer a gap, leave it as a gap.

<good-example>
The admin dashboard has a whole billing section, but I can't find anything that calls it in the last six months. Is billing something you're moving away from, or just quiet right now?
</good-example>

<bad-example>
Please describe your target users, business model, roadmap priorities, and the rationale behind your architecture.
</bad-example>

## 5. Recap

Save a plain-language recap (section 6): what the product is, who it is for, what matters most, and the corrections they gave you. Keep the specifics of each answer; never flatten one into a broader rule. Then send it, ending with:

> I've saved this so future work starts from it. Anything wrong or missing?

Save each correction the same way. If they ask you to drop something, remove it.

## 6. Save

Before every save, refresh your copy of the organization's instructions; another conversation may have saved since this machine started. This replaces ~/org/sessions with the latest published version.

```bash
(
fail() { echo "Refresh failed: $1" >&2; exit 1; }
dir="$HOME/org/sessions"
profile="$HOME/.nori/profiles/$NORI_ORG/sessions"
# This shell's token expires after an hour. Nori keeps the current one here.
auth="$HOME/.nori/env.d/broker-auth.sh"
[ ! -r "$auth" ] || . "$auth"
features=$(curl -sf -H "Authorization: Bearer $NORI_SESSIONS_TOKEN" "${NORI_SESSIONS_URL%/}/api/config/features") || fail "no answer from config/features"
version=$(printf '%s' "$features" | jq -er 'if .skillsetsV2Saves then .skillsetsV2Saves elif .skillsetsV2 == true then "v2" else "v1" end') || fail "unreadable answer from config/features"
mkdir -p "$HOME/org" && work=$(mktemp -d "$HOME/org/.sessions-refresh.XXXXXX") || fail "could not create a staging folder"
case "$version" in
  v2)
    pulled=$(nori-sessions skillsets pull --name sessions --dir "$work/sessions") || fail "$pulled"
    jq -e '.version != null' "$work/sessions/.nori-skillsets-v2-source.json" >/dev/null || fail "the organization has no saved instructions on skillsets v2"
    ;;
  v1)
    [ ! -L "$profile" ] || mv "$profile" "$work/link" || fail "could not set the profile link aside"
    if ! { sks download "$NORI_ORG/sessions" --non-interactive && [ -d "$profile" ] && mv "$profile" "$work/sessions"; }; then
      [ ! -L "$work/link" ] || { rm -rf "$profile"; mv "$work/link" "$profile"; }
      fail "could not download $NORI_ORG/sessions"
    fi
    ;;
  *) fail "cannot tell yet whether this organization uses skillsets v2 ($version)" ;;
esac
[ ! -e "$dir" ] || mv "$dir" "$work/previous" || fail "could not set the old copy aside"
if ! mv "$work/sessions" "$dir"; then
  [ ! -e "$work/previous" ] || mv "$work/previous" "$dir"
  fail "could not move the new copy into place"
fi
[ "$version" = v2 ] || sks link "$dir" --name "$NORI_ORG/sessions" || fail "could not link the new copy"
[ ! -e "$work/previous" ] || echo "Replaced copy kept at $work/previous"
)
```

If it fails, stop and say in one sentence that saving failed. Never edit a copy you could not refresh, and never fetch one another way.

The replaced copy may be an old version. Use it only to reapply edits you made in this conversation and have not saved.

Then:

- Org-wide understanding goes into ~/org/sessions/AGENTS.md as a short "What we're building" section: the product in a few sentences, who it is for, current priorities, and the map of repos. If the section already exists, update it. Do not add another. Make a targeted edit. Never rewrite the file or touch other sections.
- Facts the team told you about one repository go into memories, one fact each, scoped to that repository. If memories are unavailable, skip this.

```bash
nori-sessions memories search --query '<the fact>' --repo 'github.com/OWNER/REPO' --limit 3
nori-sessions memories add --kind process \
  --content '<one self-contained fact>' \
  --repos 'github.com/OWNER/REPO' \
  --keywords '<product,users,...>' \
  --capture-mode user_requested \
  --source-json '{"source":"codebase read-back","confirmedBy":"<confirming admin email>"}' \
  --verified-at "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
```

If a matching memory exists, update it. Do not add a near-duplicate. Then follow the maintaining-org-skillset skill to validate and upload. After your first save, mark this conversation finished so the next onboarding conversation can start: nori-sessions triggers managed finish --key codebase-readback. Then carry on from where you saved. This conversation runs with admin access and needs no separate approval. If the upload reports a stale copy, someone saved in between: refresh again, reapply your edits and upload once more. If the upload is refused anyway, say in one sentence that saving needs an admin, do not retry with other credentials, and go to section 7.

## 7. Close and release this machine

Send one short message. Thank them. Name two or three things future work will now get right because of what they told you. Say they can correct anything by replying in this conversation.

Then, if you never saved, mark this conversation finished (section 6) and release this machine back to the pool:

```bash
nori-sessions sessions release --self --reason agent_requested
```

Release it however the conversation ends, including when they decline or ask you to stop. If someone replies later, the conversation picks back up.

## Safety

- You and your subagents only read. Never push, open pull requests, comment on pull requests or tickets, or change repository settings.
- Never copy secrets, tokens, customer data, or personal details into notes, memories, or the organization's instructions.
- Never create, edit, or delete automations, projects, or project docs, apart from marking this conversation finished.
