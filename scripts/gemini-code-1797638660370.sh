mkdir -p src/components/ui

cat << 'EOF' > src/components/ui/Timeline.astro
---
interface Props {
  class?: string;
}

const { class: className = "" } = Astro.props;
---

<ol class:list={["not-prose m-0 list-none p-0 font-sans", className]}>
  <slot />
</ol>
EOF

cat << 'EOF' > src/components/ui/TimelineItem.astro
---
interface Props {
  active?: boolean;
  step?: string;
  class?: string;
}

const { active = false, step, class: className = "" } = Astro.props;
const hasStep = typeof step === "string" && step.length > 0;
---

<li
  aria-current={active ? "step" : undefined}
  class:list={["group relative flex gap-5 pb-10 last:pb-0 sm:gap-6", className]}
>
  <div class="relative flex shrink-0 flex-col items-center">
    {
      hasStep ? (
        <span
          aria-hidden="true"
          class:list={[
            "relative z-10 flex size-9 items-center justify-center rounded-full border-2 font-heading text-xs font-semibold tracking-wide transition-colors",
            active
              ? "border-accent bg-accent text-on-accent"
              : "border-border bg-surface text-text",
          ]}
        >
          {step}
        </span>
      ) : (
        <span
          aria-hidden="true"
          class:list={[
            "relative z-10 mt-1.5 flex size-3.5 items-center justify-center rounded-full border-2 transition-colors",
            active
              ? "border-accent bg-accent ring-4 ring-bg"
              : "border-border bg-surface",
          ]}
        />
      )
    }
    <span aria-hidden="true" class="w-px flex-1 bg-border group-last:hidden" />
  </div>

  <div class:list={["min-w-0 flex-1", hasStep ? "pt-1" : ""]}>
    <slot />
  </div>
</li>
EOF

cat << 'EOF' > src/components/ui/TimelineTime.astro
---
interface Props {
  class?: string;
}

const { class: className = "" } = Astro.props;
---

<p
  class:list={[
    "m-0 mb-1 text-xs font-medium tracking-wide uppercase text-text-muted",
    className,
  ]}
>
  <slot />
</p>
EOF

cat << 'EOF' > src/components/ui/TimelineTitle.astro
---
interface Props {
  as?: "h3" | "h4" | "p";
  class?: string;
}

const { as: Tag = "h3", class: className = "" } = Astro.props;
---

<Tag
  class:list={[
    "m-0 mb-1.5 font-heading text-lg font-semibold leading-snug text-text",
    className,
  ]}
>
  <slot />
</Tag>
EOF

cat << 'EOF' > src/components/ui/TimelineDescription.astro
---
interface Props {
  class?: string;
}

const { class: className = "" } = Astro.props;
---

<p
  class:list={[
    "m-0 max-w-reading text-base leading-relaxed text-text",
    className,
  ]}
>
  <slot />
</p>
EOF

cat << 'EOF' > src/components/ui/EvaluationTimeline.astro
---
import Timeline from "./Timeline.astro";
import TimelineItem from "./TimelineItem.astro";
import TimelineTime from "./TimelineTime.astro";
import TimelineTitle from "./TimelineTitle.astro";
import TimelineDescription from "./TimelineDescription.astro";
---

<Timeline class="my-8 max-w-2xl">
  <TimelineItem step="01" active>
    <TimelineTime>Step 1 · 15 minutes</TimelineTime>
    <TimelineTitle>Free consultation</TimelineTitle>
    <TimelineDescription>
      Schedule a 15-minute Zoom call with Dr. Trampush to discuss your concerns
      and determine if our services meet your needs.
    </TimelineDescription>
  </TimelineItem>

  <TimelineItem step="02">
    <TimelineTime>Step 2 · 4 to 8 hours</TimelineTime>
    <TimelineTitle>Assessment</TimelineTitle>
    <TimelineDescription>
      Complete comprehensive testing tailored to your specific concerns
      (typically 4 to 8 hours across multiple sessions).
    </TimelineDescription>
  </TimelineItem>

  <TimelineItem step="03">
    <TimelineTime>Step 3 · Feedback and report</TimelineTime>
    <TimelineTitle>Results and action plan</TimelineTitle>
    <TimelineDescription>
      Receive detailed findings, diagnosis (if applicable), and actionable
      recommendations for home, school, or work.
    </TimelineDescription>
  </TimelineItem>
</Timeline>
EOF