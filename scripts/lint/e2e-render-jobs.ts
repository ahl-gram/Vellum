import type { Rule } from "eslint";
import type { RenderJob } from "../../src/site/explorer/worker-client.ts";

const KINDS = { draw: true, region: true, atlas: true, prospect: true, ribbon: true, tour: true } satisfies Record<
  RenderJob["kind"],
  true
>;
const JOB_TEXT = new RegExp(`["']?\\bkind["']?\\s*:\\s*["'\`](?:${Object.keys(KINDS).join("|")})["'\`]`);

const e2eRenderJobTyped: Rule.RuleModule = {
  meta: {
    type: "problem",
    messages: {
      found:
        "a render job is not written as text inside a page script, where the type checker never reads it: build it in Node as a typed job and send it as ${jobText(job)} (jobText in e2e/support/render-jobs.ts, Issue #1545)",
    },
  },
  create(context) {
    const judge = (node: Rule.Node, text: string | null | undefined): void => {
      if (typeof text === "string" && JOB_TEXT.test(text)) context.report({ node, messageId: "found" });
    };
    return {
      Literal: (node) => {
        if (typeof node.value === "string") judge(node, node.value);
      },
      TemplateElement: (node) => judge(node, node.value.cooked),
    };
  },
};

export default { rules: { "e2e-render-job-typed": e2eRenderJobTyped } };
