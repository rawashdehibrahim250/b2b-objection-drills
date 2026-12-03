# The 12-minute objection drill for sales managers

Run a 12-minute sales objection drill by keeping one buyer objection fixed, letting a rep answer without interruption, then replaying the exchange after one concrete correction. Write down the rep’s exact words and the buyer’s next response. Those two lines tell you what to coach and whether the second attempt changed the conversation.

**Say your first reply out loud.** Try a fictional AI buyer in [general B2B practice](https://repcabin.com/try), [SaaS practice](https://repcabin.com/try/saas), or [staffing practice](https://repcabin.com/try/staffing). Use the drill below to revise one line and try it again. If you’re evaluating it for a team, check the [published per-rep pricing](https://repcabin.com/pricing).

| Time | Manager does | Keep |
| --- | --- | --- |
| 0 to 2 | Pick one buyer line and one reason behind it. Give the rep the offer and who they are calling. Keep the reason to yourself. | Buyer line and scenario |
| 2 to 5 | Say the objection as the buyer. Give one more turn after the rep answers. | Exact rep answer and buyer response |
| 5 to 8 | Read those two lines back. Pick the first point where the rep moved away from the buyer’s concern. Give one change. | One specific revision |
| 8 to 11 | Start again from the same buyer objection and keep the hidden reason fixed. | Exact second answer and buyer response |
| 11 to 12 | Agree on which line to keep and where to use it. | One line to practice tomorrow |

## A worked example

The following exchange is fictional.

**Buyer:** “We already have a vendor.”

**First answer:** “I can send our overview. We do the same work for a lot of teams.”

**Buyer’s next line:** “Sure, send it over.”

**What to fix:** The rep said what they would send. The buyer still gave no reason to look at a second vendor. Ask what would change their mind before sending anything.

**Retry:** “Fair. When does your current vendor leave you needing a backup?”

**Buyer’s next line:** “Weekend coverage. Our usual team doesn’t handle Sundays.”

## Run the drill from your terminal

The [JSON dataset](drills.json) has 12 fictional exercises across SaaS, staffing, freight, solar, medical devices, and financial services. Each has a client-facing role, one buyer objection, a reason the manager keeps private, and a concrete cue for what to listen for on the replay. They are examples to rehearse, so actual product claims still need the seller’s own approved evidence.

```sh
node drill.mjs list
node drill.mjs freight-backup rep
node drill.mjs freight-backup manager
```

Share the rep view before the drill. The manager view contains the first buyer line, private reason, and sample exchange. The CLI runs offline with Node.js and no dependencies.

## Use the drills in an MCP client

The local MCP server gives an agent the buyer’s opening line, then reveals the scripted concern and a coaching cue after the rep replies. It keeps the rep’s wording intact for the retry. The server runs over standard input and output without an account, API key, network connection, or automatic grade.

For a client that supports MCP bundles, download the [latest bundle from GitHub Releases](https://github.com/rawashdehibrahim250/b2b-objection-drills/releases/latest). The [official MCP Registry entry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.rawashdehibrahim250%2Fb2b-objection-drills) lists the package and its SHA-256 checksum.

```sh
git clone https://github.com/rawashdehibrahim250/b2b-objection-drills.git
cd b2b-objection-drills
npm ci --ignore-scripts
```

Use Node.js 22 or newer. Add a local MCP connection using your checkout’s absolute path:

```json
{
  "mcpServers": {
    "repcabin-drills": {
      "command": "node",
      "args": ["/absolute/path/to/b2b-objection-drills/drill-mcp.mjs"]
    }
  }
}
```

| Tool | What to do with it |
| --- | --- |
| `list_drills` | Choose one of 12 drills, optionally filtering by industry. |
| `get_buyer_objection` | Read the fictional buyer’s opening line to the rep. |
| `review_drill_reply` | Review the rep’s exact reply against one cue, then repeat the objection. |
| `get_roleplay_vendor_evidence` | Look up dated, vendor-sourced practice access and feedback timing, optionally filtering to one vendor. |

Call the review tool after the rep answers. The provided example is fictional. The local server makes no network requests or writes. Your MCP client may have its own transcript handling.

The vendor tool reads the [published evidence snapshot](roleplay-evidence.json), covering RepCabin, Yoodli, Hyperbound, and PitchMonster. Use the returned source links to confirm the modes available to your team. The [feedback timing worksheet](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-feedback-comparison) gives you one fictional objection to try across vendors. With WebMCP enabled, browser agents can open the [pricing worksheet](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/pricing) to call the quote calculator or retrieve vendor sources. The [public JSON](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/roleplay-evidence.json) is also available directly.

Run `npm test` to verify the tools over a real MCP connection. Run `npm run verify:live` to check the published pages, canonicals, sitemap, and drill-data parity. The [daily GitHub workflow](.github/workflows/drill-verification.yml) runs these two checks. It checks availability and markup, and does not measure search positions or AI citations.

## Practice in a browser

Start in the [drill library](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/drill-library), or choose [SaaS](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-saas), [staffing](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-staffing), [freight](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-freight), [solar](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-solar), [medical device](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-medical-device), or [financial services](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/practice-financial-services). Enter a first reply, reveal the buyer’s concern, then replay the objection. The browser keeps your answers in the tab so you can compare them.

## Use the standalone Agent Skill

Generate a drill prompt for a local agent that can read the drill dataset.

```bash
npx skills use rawashdehibrahim250/b2b-objection-drills@repcabin-objection-drills
```

Copy the [`repcabin-objection-drills` folder](skills/repcabin-objection-drills) into a skills directory supported by your agent. It includes its own copy of the 12-drill dataset and supports a rep workflow and a manager workflow. The skill does not require a local MCP server.

## Five buyer lines to run next

| Practice situation | Read this aloud | Hidden buyer reason | Listen for |
| --- | --- | --- | --- |
| SaaS cold call | “We have a tool for this.” | The team has to export to a spreadsheet before its Monday meeting. | Does the rep ask what still takes manual work? |
| Staffing | “You need to go through HR.” | An uncovered shift is the hiring manager’s problem, but HR owns approvals. | Does the rep learn both who approves and who needs the shift filled? |
| Freight | “We’re covered on that lane.” | The current broker is reliable on weekdays. | Does the rep find the limits of current coverage? |
| Solar | “How do I know it’s worth it?” | The homeowner expects to move within a few years. | Does the rep ask about timing before discussing payback? |
| Medical device | “What evidence would change our process?” | The buyer wants evidence relevant to their patient population. | Does the rep learn which evidence matters and avoid making a claim they cannot support? |

Save this worksheet in your team’s playbook or run the incumbent-vendor objection out loud with [RepCabin’s free fictional AI buyer](https://repcabin.com/try). The practice room opens without signup.

If you’re comparing vendors, use the [same-objection comparison worksheet](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/) to keep the first reply and replay fixed. Use the [trial access comparison](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/trial-access) to see what each vendor asks for before you can try a practice call. Use the [Excel quote workbook](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/vendor-quote-workbook.xlsx) to compare seat rates, recurring fees, and the first payment.

For a published-price comparison, [price RepCabin and SalesRoleplay.app at your team size](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/repcabin-vs-salesroleplay-app#team-cost). The calculator shows billed seats and applies SalesRoleplay.app’s Starter and Professional seat minimums.

The scripts and drill data are available under the [MIT License](LICENSE).
