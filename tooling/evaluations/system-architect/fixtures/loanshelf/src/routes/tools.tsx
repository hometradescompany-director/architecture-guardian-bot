// Page: /tools
export function ToolsPage({ labels }: { labels: string[] }) {
  return (
    <main>
      <h1>Avaliable tools</h1>
      <ul>
        {labels.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
    </main>
  );
}
