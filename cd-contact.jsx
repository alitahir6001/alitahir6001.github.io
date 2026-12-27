// Console Dossier — Hit me up (/contact/). Contact page. Deliberately minimal: what I
// work on and how to reach me. No capability list — the capabilities live on Trajectory
// and the evidence lives on About.

function Contact() {
  useReveal('contact');
  return (
    <div className="cd-wrap no-foot">
      <StatusBar station="OPEN CHANNEL" cur="contact" />

      <section className="cd-intro">
        <div className="k" data-reveal>— Contact · Open channel</div>
        <h1 data-reveal>Hit me <span className="a">up.</span></h1>
        <p className="lead" data-reveal>
          I work on <strong>AI engineering</strong> — agent tooling, MCP integrations, and the
          backend systems underneath them. What interests me most is the part of that work sitting
          at the <span className="a">intersection of AI and human behavior</span>: how people come to
          trust these systems, learn from them, and change what they do because of them.
        </p>
        <p className="lead sub" data-reveal>
          It's one long thread. I studied psychology and ran my own research
          before I wrote production software, and the two have never been separate for me — Pocket
          Professor is a learning-behavior problem wearing a backend. If you're
          building something people have to understand, adopt, or be changed by, I'd enjoy comparing
          notes. Based in Richmond, Virginia.
        </p>
      </section>

      <div className="cd-band" data-reveal>
        <span className="a">§ 01</span><span className="ln"></span><span className="end">how to reach me</span>
      </div>
      <div className="cd-contact" data-reveal>
        <a href="mailto:ali@pakfro.dev"><span className="k">Email</span><span className="v">ali@pakfro.dev</span><span className="go">→</span></a>
        <a href="https://github.com/alitahir6001" target="_blank" rel="noopener noreferrer"><span className="k">GitHub</span><span className="v">github.com/alitahir6001</span><span className="go">→</span></a>
        <a href="https://linkedin.com/in/ali-t-06748432" target="_blank" rel="noopener noreferrer"><span className="k">LinkedIn</span><span className="v">linkedin.com/in/ali-t-06748432</span><span className="go">→</span></a>
      </div>
    </div>
  );
}

window.Contact = Contact;
