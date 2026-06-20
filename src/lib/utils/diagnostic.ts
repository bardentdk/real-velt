export type DiagnosticStatus = "ready" | "missing";

export type DiagnosticCheck = {
  label: string;
  status: DiagnosticStatus;
  detail: string;
};

export function getEnvStatus(name: string, value: string | undefined): DiagnosticCheck {
  const configured = Boolean(value && value.trim().length > 0);

  return {
    label: name,
    status: configured ? "ready" : "missing",
    detail: configured ? "Configuré sans exposition de valeur" : "À configurer"
  };
}

export function summarizeChecks(checks: DiagnosticCheck[]) {
  const ready = checks.filter((check) => check.status === "ready").length;

  return {
    ready,
    total: checks.length,
    missing: checks.length - ready
  };
}
