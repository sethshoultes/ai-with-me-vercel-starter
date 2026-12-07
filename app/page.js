export default function Home() {
  return (
    <main>
      <h1>My site</h1>
      <p>This is your new site. Change this page in <code>app/page.js</code>.</p>
      <p>
        Your site also tells AI apps where your AI With Me memory lives, in{' '}
        <a href="/.well-known/ai-catalog.json">/.well-known/ai-catalog.json</a>. It names no person and no account.
        To keep notes, open <a href="https://mcp.ai-with-me.com/account">your AI With Me account</a>, then connect your
        AI app to <code>https://mcp.ai-with-me.com</code>.
      </p>
    </main>
  );
}
