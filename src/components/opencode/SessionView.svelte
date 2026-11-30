<script lang="ts">
  import { onDestroy } from "svelte";
  import Composer from "./Composer.svelte";
  import Icon from "./Icon.svelte";
  import ProjectAvatar from "./ProjectAvatar.svelte";
  import { AGENT_MODES, EFFORTS, MODELS, PROJECTS } from "./data";
  import type { DemoSession, MessagePart } from "./sessions";

  let { session }: { session: DemoSession } = $props();

  let copied = $state<Record<string, boolean>>({});
  let resetTimers: Record<string, ReturnType<typeof setTimeout>> = {};

  onDestroy(() => {
    Object.values(resetTimers).forEach(clearTimeout);
  });

  async function copyResponse(id: string, parts: MessagePart[]) {
    const text = parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("\n\n");
    if (!text || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }

    copied[id] = true;
    clearTimeout(resetTimers[id]);
    resetTimers[id] = setTimeout(() => (copied[id] = false), 2000);
  }

  const project = $derived(
    PROJECTS.find((item) => item.id === session.projectId) ?? PROJECTS[0],
  );
  const agent = $derived(
    AGENT_MODES.find((item) => item.id === session.agentId)?.label ??
      session.agentId,
  );
  const model = $derived(
    MODELS.find((item) => item.id === session.modelId)?.name ?? session.modelId,
  );
  // Like the real app, the effort level qualifies the model without a separator.
  const effort = $derived(
    session.effortId === "default"
      ? undefined
      : (EFFORTS.find((item) => item.id === session.effortId)?.label ??
        session.effortId),
  );

  const circumference = 2 * Math.PI * 6.5;
  const contextDash = $derived(
    `${((session.context.percent / 100) * circumference).toFixed(1)} ${circumference.toFixed(1)}`,
  );
</script>

<div class="session">
  <div class="panel">
    <div class="timeline">
      <div class="header">
        <span class="location">
          <ProjectAvatar name={project.name} size={16} />
          <span>{project.name}</span>
          <span class="slash">/</span>
        </span>
        <span class="title-group">
          <span class="title">{session.title}</span>
          <button
            class="icon-button"
            type="button"
            title="More options"
            aria-label="More options"
          >
            <Icon name="outline-dots" size={16} />
          </button>
        </span>
        <span class="actions">
          <button
            class="context-button"
            type="button"
            title="Toggle session context"
            aria-label="Toggle session context"
          >
            <svg
              class="usage-ring"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="var(--oc-icon-weak)"
                stroke-width="2"
              />
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="var(--oc-icon-base)"
                stroke-width="2"
                stroke-dasharray={contextDash}
                transform="rotate(-90 8 8)"
              />
            </svg>
            <span>{session.context.label}</span>
          </button>
          <button
            class="icon-button"
            type="button"
            title="Session details"
            aria-label="Session details"
          >
            <Icon name="window-analytics" size={16} />
          </button>
          <button
            class="icon-button"
            type="button"
            title="Toggle review"
            aria-label="Toggle review"
          >
            <Icon name="layout-right" size={16} />
          </button>
        </span>
      </div>

      <div class="messages">
        {#each session.messages as message (message.id)}
          {#if message.role === "user"}
            <div class="turn user">
              <div class="bubble">{message.text}</div>
              <div class="meta">
                <span>{agent}</span><span>·</span><span>{model}</span>{#if effort}<span class="effort">{effort}</span>{/if}
              </div>
            </div>
          {:else}
            <div class="turn assistant">
              {#each message.parts as part, index (index)}
                {#if part.type === "text"}
                  <p class="text">{part.text}</p>
                {:else}
                  <div class="tool-summary">
                    <span>{part.text}</span>
                    <span class="arrow">
                      <Icon name="fill-triangle-down" size={16} />
                    </span>
                  </div>
                {/if}
              {/each}
              <div class="meta">
                <button
                  class="copy-button"
                  type="button"
                  title={copied[message.id] ? "Copied" : "Copy response"}
                  aria-label={copied[message.id] ? "Copied" : "Copy response"}
                  onclick={() => void copyResponse(message.id, message.parts)}
                >
                  <Icon
                    name={copied[message.id] ? "check" : "copy"}
                    size={14}
                  />
                </button>
                <span>{agent}</span><span>·</span><span>{model}</span>{#if effort}<span class="effort">{effort}</span>{/if}
              </div>
            </div>
          {/if}
        {/each}
      </div>
    </div>

    <div class="dock">
      <div class="dock-inner">
        {#key session.id}
          <Composer
            docked
            agent={session.agentId}
            modelId={session.modelId}
            effort={session.effortId}
          />
        {/key}
      </div>
    </div>
  </div>
</div>

<style>
  .session {
    display: flex;
    height: 100%;
    min-height: 0;
    padding: 8px;
  }

  .panel {
    position: relative;
    isolation: isolate;
    display: flex;
    min-height: 0;
    flex: 1;
    flex-direction: column;
    overflow: hidden;
    border-radius: 10px;
    background: var(--oc-bg-base);
    box-shadow: var(--oc-elevation-raised);
  }

  .timeline {
    min-height: 0;
    flex: 1;
    overflow-y: auto;
    scrollbar-width: none;
    mask-image: linear-gradient(
      to top,
      transparent 0,
      rgba(0, 0, 0, 0.16) 5px,
      rgba(0, 0, 0, 0.5) 10px,
      rgba(0, 0, 0, 0.84) 15px,
      #000 20px
    );
  }

  .timeline::-webkit-scrollbar {
    display: none;
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 30;
    display: flex;
    height: 48px;
    align-items: center;
    padding: 0 12px 0 10px;
    background: var(--oc-bg-base);
  }

  .location {
    display: inline-flex;
    height: 28px;
    min-width: 0;
    max-width: 220px;
    flex: none;
    align-items: center;
    gap: 6px;
    padding: 0 6px;
    border-radius: 6px;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    letter-spacing: -0.04px;
  }

  .location > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .slash {
    color: var(--oc-icon-muted);
  }

  .title {
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 530;
    line-height: 16px;
    letter-spacing: -0.04px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: 6px;
  }

  .messages {
    display: flex;
    width: 100%;
    max-width: 744px;
    flex-direction: column;
    gap: 24px;
    margin: 0 auto;
    padding: 16px 24px 140px;
  }

  .turn {
    display: flex;
    min-width: 0;
    flex-direction: column;
  }

  .turn.user {
    align-items: flex-end;
  }

  .bubble {
    max-width: min(82%, 64ch);
    padding: 8px 12px;
    border-radius: 10px;
    background: var(--oc-bg-layer-02);
    color: var(--oc-text-base);
    font-size: 14px;
    font-weight: 440;
    line-height: 150%;
    white-space: pre-wrap;
  }

  .text {
    margin: 0;
    color: var(--oc-text-base);
    font-size: 14px;
    font-weight: 440;
    line-height: 160%;
    white-space: pre-wrap;
  }

  .turn.assistant {
    gap: 12px;
  }

  .tool-summary {
    display: flex;
    min-width: 0;
    gap: 4px;
    color: var(--oc-text-faint);
    font-size: 12px;
    font-weight: 440;
    line-height: 18px;

    &:hover {
      .arrow {
        display: inline-flex;
      }
    }

    .arrow {
      display: none;
      flex: none;
      color: var(--oc-icon-strong);
    }
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 8px;
    color: var(--oc-text-faint);
    font-size: 12px;
    font-weight: 440;
    line-height: 18px;
    letter-spacing: 0.05px;
    opacity: 0;
    transition: opacity 120ms ease;
  }

  .meta .effort {
    flex: none;
  }

  .turn.assistant .meta {
    margin-top: 0;
  }

  .turn:hover .meta {
    opacity: 1;
  }

  .copy-button {
    display: grid;
    width: 20px;
    height: 20px;
    flex: none;
    place-items: center;
    margin-left: -2px;
    border-radius: 4px;
    color: var(--oc-icon-muted);
  }

  .copy-button:hover {
    background: var(--oc-overlay-hover);
  }

  .copy-button:active {
    background: var(--oc-overlay-pressed);
    color: var(--oc-icon-base);
  }

  .dock {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 70;
    display: flex;
    justify-content: center;
    padding: 0 12px 12px;
    pointer-events: none;
  }

  .dock-inner {
    width: 100%;
    max-width: 744px;
    pointer-events: auto;
  }

  .title-group {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 6px;
  }

  .title-group .title {
    width: fit-content;
    flex: 0 1 auto;
  }

  .icon-button {
    display: grid;
    width: 28px;
    height: 28px;
    flex: none;
    place-items: center;
    border-radius: 6px;
    color: var(--oc-icon-muted);
  }

  .icon-button:hover {
    background: var(--oc-overlay-hover);
  }

  .icon-button:active {
    background: var(--oc-overlay-pressed);
    color: var(--oc-icon-base);
  }

  .context-button {
    display: inline-flex;
    height: 28px;
    flex: none;
    align-items: center;
    gap: 8px;
    padding: 0 6px;
    border-radius: 6px;
    color: var(--oc-text-faint);
    font-size: 13px;
    font-weight: 440;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
    white-space: nowrap;
  }

  .context-button:hover {
    background: var(--oc-overlay-hover);
  }

  .context-button:active {
    background: var(--oc-overlay-pressed);
    color: var(--oc-text-muted);
  }

  .usage-ring {
    flex: none;
  }
</style>
