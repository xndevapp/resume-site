import { useApp } from "../context/AppContext";
import { Header, Reveal, MonoChip } from "../components/chrome";
import type { ProcessStep } from "../data/resume";

function Step({ step, n }: { step: ProcessStep; n: number }) {
  const { loc } = useApp();
  const r = loc.process.rolesLabel;
  return (
    <Reveal className="step" delay={Math.min(n, 6) * 50}>
      <div className="step-node">{n + 1}</div>
      <div className="step-card">
        <h3 className="step-title">{step.t}</h3>
        <p className="step-desc">{step.d}</p>
        <div className="roles">
          <div className="role me">
            <span className="role-key">{r.me}</span>
            <span className="role-txt">{step.me}</span>
          </div>
          <div className="role ai">
            <span className="role-key">{r.ai}</span>
            <span className="role-txt">{step.ai}</span>
          </div>
        </div>
        {step.chips && step.chips.length ? (
          <div className="step-chips">
            {step.chips.map((c, i) => (
              <MonoChip key={i}>{c}</MonoChip>
            ))}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

export function ProcessPage() {
  const { loc } = useApp();
  const p = loc.process;
  return (
    <div className="page">
      <Header />
      <main>
        <section className="shell proc-head">
          <Reveal>
            <span className="kicker" style={{ display: "block", marginBottom: 14 }}>
              making-of
            </span>
            <h1 className="proc-title">{p.title}</h1>
            <p className="proc-intro">{p.intro}</p>
          </Reveal>
        </section>

        <section className="shell section" style={{ paddingTop: 0 }}>
          <div className="timeline">
            {p.steps.map((step, i) => (
              <Step key={i} step={step} n={i} />
            ))}
          </div>
        </section>

        <section className="shell section" aria-labelledby="stack-t">
          <Reveal className="sec-head">
            <span className="kicker">stack</span>
            <h2 className="sec-title" id="stack-t">
              {p.stackTitle}
            </h2>
          </Reveal>
          <div className="stack-grid">
            {p.stack.map((g, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="stack-card">
                  <div className="stack-label">{g.label}</div>
                  <div className="chips">
                    {g.items.map((it, j) => (
                      <MonoChip key={j}>{it}</MonoChip>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
