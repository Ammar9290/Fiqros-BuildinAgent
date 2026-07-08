
///Authenticaion
import type { NextRequest } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import {
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2"; 
import {
  
  convertMessagesToVercelAISDKMessages,
  convertToolsToVercelAITools,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";


const builtInAgent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) => {
    const tools = convertToolsToVercelAITools(input.tools);
    return streamText({
      model: openai("gpt-4o"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      tools,
      abortSignal,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: builtInAgent },
  a2ui: {},
  runner: new InMemoryAgentRunner(),

});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
hooks: {
  onRequest: ({ request }) => {
    const pathname = new URL(request.url).pathname;

    // Allow runtime discovery
    if (pathname.endsWith("/info")) {
      console.log("✅ Allowing /info");
      return;
    }

    const authHeader = request.headers.get("authorization");

    console.log("Auth:", authHeader);

    if (authHeader !== "Bearer test-token") {
      throw new Response("Unauthorized", { status: 401 });
    }

    console.log("✅ AUTH SUCCESS");
  },
}
});

export const POST = (req: NextRequest) => handler(req);
export const GET = (req: NextRequest) => handler(req);
