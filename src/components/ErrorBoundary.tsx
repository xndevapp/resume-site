import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Catches render errors and shows a visible, readable message instead of a
 * blank screen. Styles are inline so the fallback works even if CSS fails.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[resume-site] render error:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#1b1916",
          color: "#ece5da",
        }}
      >
        <div
          style={{
            maxWidth: 560,
            width: "100%",
            border: "1px solid #332f29",
            borderRadius: 14,
            padding: "28px 26px",
            background: "#25221e",
          }}
        >
          <h1 style={{ margin: "0 0 10px", fontSize: 22 }}>Что-то пошло не так</h1>
          <p style={{ margin: "0 0 14px", color: "#a79d8f" }}>
            Страница не отрисовалась из-за ошибки интерфейса.
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              fontFamily: "ui-monospace, monospace",
              fontSize: 13,
              background: "#1b1916",
              border: "1px solid #332f29",
              borderRadius: 8,
              padding: "12px 14px",
              color: "#d2885e",
              margin: "0 0 18px",
            }}
          >
            {String(this.state.error.message || this.state.error)}
          </pre>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              appearance: "none",
              border: 0,
              cursor: "pointer",
              background: "#c2724b",
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              padding: "10px 18px",
              borderRadius: 8,
            }}
          >
            Перезагрузить
          </button>
        </div>
      </div>
    );
  }
}
