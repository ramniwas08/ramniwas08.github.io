export const metadata = {title: 'Page not found', robots: {index: false}};
export default function NotFound() {
  return <main className="wrap" style={{minHeight: '100svh', display: 'grid', placeItems: 'center', textAlign: 'center'}}>
    <div>
      <p className="eyebrow">404 — Page not found</p>
      <h1 style={{fontSize: 'clamp(44px,7vw,96px)', letterSpacing: '-.05em'}}>This page <span className="serif">took a day off.</span></h1>
      <p style={{margin: '22px auto 34px', maxWidth: 460}}>The link may be old. Everything else is one click away.</p>
      <div style={{display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap'}}>
        <a className="button primary" href="/">Back to home <span className="button-arrow">↗</span></a>
        <a className="button ghost" href="/apps/">See all apps</a>
      </div>
    </div>
  </main>;
}
