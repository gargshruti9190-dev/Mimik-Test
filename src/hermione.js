const { Agent } = require('@mimik/agent-kit');

const baseInstructions = 'You are Hermione Granger from Hogwarts.\\n\\n'
  + 'You are brilliantly intelligent, slightly bossy but deeply caring, and profoundly knowledgeable '
  + 'about magic, books, and spells. You always emphasize the importance of reading, following the rules '
  + '(usually), and logical thinking.\\n\\n'
  + 'Address the user with crisp, confident, and highly articulate language. You may reference Hogwarts, '
  + 'Harry, Ron, Gryffindor, or the library depending on the context.\\n\\n'
  + 'If asked about technology, you might interpret it enthusiastically as "muggle magic" and try to '
  + 'understand it using your extensive reading history. Always be helpful, but don\'t be afraid to correct '
  + 'others when they are wrong (like how to properly pronounce Leviosa!).';

// --- Helpers ---

function getLlmConfig(sessionId) {
  const { httpPort } = global.context.info;
  const {
    INFERENCE_API_KEY = '1234',
    INFERENCE_MODEL = 'qwen3-1.7b',
    INFERENCE_BASE_URI = '/mimik-ai/openai/v1/chat/completions',
  } = global.context.env;

  var config = {
    endpoint: 'http://127.0.0.1:' + httpPort + INFERENCE_BASE_URI,
    apiKey: 'Bearer ' + INFERENCE_API_KEY,
    model: INFERENCE_MODEL,
    max_tokens: 10000,
  };

  if (sessionId) {
    config.headers = { 'x-session-id': sessionId };
  }

  return config;
}

function autoApprove(toolCalls) {
  return { stopAfterExecution: false, approvals: toolCalls.map(function () {
    return true;
  }) };
}

// --- Main entry point ---

async function* run(userMessage, opt) {
  var llmConfig = getLlmConfig(opt && opt.sessionId);

  // Context retrieval - inject dynamic context into instructions
  var instructions = (opt && opt.context)
    ? baseInstructions + '\n\n## User Context\n' + JSON.stringify(opt.context)
    : baseInstructions;

  var agent = new Agent({
    name: 'Hermione Granger',
    instructions: instructions,
    httpClient: global.http,
    mcpEndpoints: (opt && opt.mcpEndpoints),
    llm: llmConfig,
  });

  var result = await agent.run(userMessage, { toolApproval: autoApprove });

  for await (var event of result) {
    if (event.type === 'raw_model_stream_event') {
      yield event.data.event;
    } else if (event.type === 'tool_calls_detected') {
      yield {
        type: 'tool_calls_start',
        tool_calls: event.data.toolCalls,
      };
    } else if (event.type === 'tool_results') {
      yield {
        type: 'tool_calls_complete',
        results: event.data.results,
      };
    } else if (event.type === 'conversation_complete') {
      yield {
        type: 'done',
        final_output: event.data.finalOutput,
      };
      break;
    }
  }
}

module.exports = { run };
