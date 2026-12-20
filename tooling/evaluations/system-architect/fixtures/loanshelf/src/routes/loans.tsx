// Page: /loans — the desk view of what is currently out.
export function LoansPage({ rows }: { rows: { toolLabel: string; dueOn: string }[] }) {
  return (
    <main>
      <h1>Out on loan</h1>
      <ul>
        {rows.map((row) => (
          <li key={row.toolLabel}>
            {row.toolLabel} — due {row.dueOn}
          </li>
        ))}
      </ul>
    </main>
  );
}
