import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

test("an MCP client can run all fictional drills without seeing review cues before answering", { timeout: 15000 }, async context => {
  const client = new Client({ name: "drill-kit-test", version: "1.0.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../drill-mcp.mjs", import.meta.url))],
  });
  context.after(() => client.close());
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(), ["get_buyer_objection", "list_drills", "review_drill_reply"]);
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint && !tool.annotations.openWorldHint));
  const all = await client.callTool({ name: "list_drills", arguments: {} });
  assert.equal(all.structuredContent.drills.length, 12);
  const freight = await client.callTool({ name: "list_drills", arguments: { industry: "Freight" } });
  assert.deepEqual(freight.structuredContent.drills.map(drill => drill.id), ["freight-backup", "freight-tracking"]);
  for (const row of all.structuredContent.drills) {
    const start = await client.callTool({ name: "get_buyer_objection", arguments: { id: row.id } });
    assert.equal(start.structuredContent.fictional, true);
    assert.equal(start.structuredContent.id, row.id);
    assert.ok(start.structuredContent.buyerObjection.length > 0);
    assert.equal(start.structuredContent.fictionalBuyerConcern, undefined);
    assert.equal(start.structuredContent.listenFor, undefined);

    const firstReply = "  Which part still takes manual work? <em>one detail</em>  ";
    const retryReply = "What happens the next time it breaks?";
    const review = await client.callTool({
      name: "review_drill_reply",
      arguments: { id: row.id, firstReply, retryReply },
    });
    assert.equal(review.structuredContent.firstReply, firstReply);
    assert.equal(review.structuredContent.retryReply, retryReply);
    assert.equal(review.structuredContent.buyerObjection, start.structuredContent.buyerObjection);
    assert.equal(review.structuredContent.practiceUrl, row.practiceUrl);
    assert.ok(review.structuredContent.fictionalBuyerConcern.length > 0);
    assert.ok(review.structuredContent.listenFor.length > 0);
    assert.equal(review.structuredContent.score, undefined);
  }
  const firstOnly = await client.callTool({
    name: "review_drill_reply",
    arguments: { id: "freight-backup", firstReply: "Which pickups are harder to cover?" },
  });
  assert.equal(firstOnly.structuredContent.retryReply, undefined);
  for (const args of [{ id: "unknown", firstReply: "Example" }, { id: "freight-backup", firstReply: "   " }]) {
    const invalid = await client.callTool({ name: "review_drill_reply", arguments: args });
    assert.equal(invalid.isError, true);
    assert.equal(invalid.structuredContent?.fictionalBuyerConcern, undefined);
  }
});
