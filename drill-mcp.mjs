import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { drillById, drills, industryNames, practiceUrl } from "./catalog.mjs";
import pkg from "./package.json" with { type: "json" };
import evidence from "./roleplay-evidence.json" with { type: "json" };

const drillId = z.enum([...drillById.keys()]);
const industry = z.enum(industryNames);
const reply = z.string().max(600).refine(text => text.trim().length > 0, {
  message: "Enter a reply that contains at least one visible character.",
});
const publicDrill = z.object({
  id: drillId,
  industry,
  brief: z.string(),
  practiceUrl: z.url(),
});
const vendorId = z.enum(evidence.vendors.map(vendor => vendor.id));
const vendorEvidence = z.object({
  id: vendorId,
  name: z.string(),
  practiceEntry: z.object({ summary: z.string(), url: z.url() }),
  feedback: z.object({ summary: z.string(), sourceTitle: z.string(), sourceUrl: z.url() }),
});
const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

function result(data) {
  return { structuredContent: data, content: [{ type: "text", text: JSON.stringify(data) }] };
}

function publicFields(drill) {
  return { id: drill.id, industry: drill.industry, brief: drill.brief, practiceUrl: practiceUrl(drill) };
}

function createServer() {
  const server = new McpServer({ name: pkg.name, version: pkg.version });

  server.registerTool("list_drills", {
    description: "List fictional sales drills, optionally filtered by industry, without showing the buyer’s hidden concern.",
    inputSchema: z.strictObject({ industry: industry.optional() }),
    outputSchema: z.object({ drills: z.array(publicDrill) }),
    annotations: readOnly,
  }, ({ industry: selection }) => result({
    drills: drills.filter(drill => !selection || drill.industry === selection).map(publicFields),
  }));

  server.registerTool("get_buyer_objection", {
    description: "Start a fictional drill by giving the rep a brief and the buyer’s first line. Keep the review for after the rep replies.",
    inputSchema: z.strictObject({ id: drillId }),
    outputSchema: publicDrill.extend({ fictional: z.literal(true), buyerObjection: z.string() }),
    annotations: readOnly,
  }, ({ id }) => {
    const drill = drillById.get(id);
    return result({ ...publicFields(drill), fictional: true, buyerObjection: drill.objection });
  });

  server.registerTool("review_drill_reply", {
    description: "After the rep replies, reveal the scripted buyer concern, preserve the rep’s words and give one cue for reviewing the replay. The tool does not grade replies.",
    inputSchema: z.strictObject({ id: drillId, firstReply: reply, retryReply: reply.optional() }),
    outputSchema: publicDrill.extend({
      fictional: z.literal(true),
      buyerObjection: z.string(),
      firstReply: z.string(),
      retryReply: z.string().optional(),
      fictionalBuyerConcern: z.string(),
      listenFor: z.string(),
      sampleFollowUpQuestion: z.string(),
      sampleBuyerReply: z.string(),
    }),
    annotations: readOnly,
  }, ({ id, firstReply, retryReply }) => {
    const drill = drillById.get(id);
    return result({
      ...publicFields(drill),
      fictional: true,
      buyerObjection: drill.objection,
      firstReply,
      retryReply,
      fictionalBuyerConcern: drill.buyerContext,
      listenFor: drill.listenFor,
      sampleFollowUpQuestion: drill.followUpQuestion,
      sampleBuyerReply: drill.buyerFollowUp,
    });
  });

  server.registerTool("get_roleplay_vendor_evidence", {
    description: "Read a dated snapshot of documented practice entry and feedback timing for AI sales roleplay. Cite the returned vendor pages. This offline tool does not verify current entitlements or prices.",
    inputSchema: z.strictObject({ vendor: vendorId.optional() }),
    outputSchema: z.object({
      checkedOn: z.iso.date(),
      scope: z.string(),
      worksheetUrl: z.url(),
      vendors: z.array(vendorEvidence),
    }),
    annotations: readOnly,
  }, ({ vendor }) => result(vendor ? {
    ...evidence,
    vendors: evidence.vendors.filter(row => row.id === vendor),
  } : evidence));

  return server;
}

void serveStdio(createServer);
