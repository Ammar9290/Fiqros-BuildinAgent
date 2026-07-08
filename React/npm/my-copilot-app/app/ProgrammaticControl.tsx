import { useAgent } from "@copilotkit/react-core/v2";
import { useCopilotKit } from "@copilotkit/react-core/v2";
import { randomUUID } from "@copilotkit/shared";

export function ProgrammaticControl() {
  const { agent } = useAgent();
  const { copilotkit } = useCopilotKit();

  const handleRun = async () => {
    agent.addMessage({
      id: randomUUID(),
      role: "user",
      content: "Hello, agent!",
    });

    await copilotkit.runAgent({ agent });
  };

  return (
    <div>
      <p>Agent ID: {agent.agentId}</p>
      <p>Thread ID: {agent.threadId}</p>
      <p>Status: {agent.isRunning ? "Running" : "Idle"}</p>
      <p>Messages: {agent.messages.length}</p>

      <div>
        {agent.messages.map((msg) => (
          <div key={msg.id}>
            <strong>{msg.role}:</strong>
            <span>{JSON.stringify(msg.content)}</span>
          </div>
        ))}
      </div>

      <div>
        {agent.isRunning ? (
          <div>
            <div className="spinner" />
            <span>Agent is processing...</span>
          </div>
        ) : (
          <span>Ready</span>
        )}
      </div>

      <button onClick={handleRun}>Send</button>
    </div>
  );
}