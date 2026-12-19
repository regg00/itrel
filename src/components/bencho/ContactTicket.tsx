import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GlyphButton } from "./GlyphButton";
import { SlideConfirm } from "./SlideConfirm";
import { playGlint, playPaid } from "./sounds";

/* The contact button opens a short "ticket" brief in place. Sends through
   Web3Forms when a key is set; without one (or with JS off, via the button's
   own href) it falls back to a pre-filled email. */

type T = {
  button: string; title: string; close: string; topics: string; topicList: string[]; urgency: string; urgencyList: string[];
  situation: string; situationHint: string; name: string; org: string; email: string; emailHint: string; send: string; sendName: string; sending: string;
  sentTitle: string; sentBody: string; sentBadge: string; needSituation: string; needEmail: string; failed: string;
};
type State = "closed" | "open" | "sending" | "sent" | "failed";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Sent = { ref: string; from: string; topics: string; urgency: string };

export function ContactTicket({ t, mailto, email, subject, formKey }: { t: T; mailto: string; email: string; subject: string; formKey: string }) {
  const [state, setState] = useState<State>("closed");
  const [err, setErr] = useState<{ situation?: string; email?: string }>({});
  const form = useRef<HTMLFormElement>(null);
  const opener = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const draft = useRef(mailto);
  const [sent, setSent] = useState<Sent | null>(null);

  // the receipt replaces the form: move focus to its title so it is read out and scrolled into view
  useEffect(() => { if (state === "sent") title.current?.focus(); }, [state]);

  const open = () => { setSent(null); setState("open"); requestAnimationFrame(() => first.current?.focus({ preventScroll: true })); };
  const close = () => { setState("closed"); setErr({}); requestAnimationFrame(() => opener.current?.querySelector("a")?.focus()); };

  // "Ouvrir un billet" in the hero links to #billet: open the ticket on arrival
  useEffect(() => {
    const check = () => { if (location.hash === "#billet") open(); };
    check();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, []);

  // runs before the slide handle commits: a missing field never unfurls it
  const validate = (): boolean => {
    const f = new FormData(form.current!);
    const situation = String(f.get("message") || "").trim();
    const from = String(f.get("email") || "").trim();
    const bad = { situation: situation ? undefined : t.needSituation, email: EMAIL_RE.test(from) ? undefined : t.needEmail };
    setErr(bad);
    if (bad.situation || bad.email) form.current!.querySelector<HTMLElement>(bad.situation ? "textarea" : "input[type=email]")?.focus();
    return !bad.situation && !bad.email;
  };

  // resolves true once the ticket is sent; false sends the slide handle back
  const send = async (): Promise<boolean> => {
    const f = new FormData(form.current!);
    const situation = String(f.get("message") || "").trim();
    const from = String(f.get("email") || "").trim();
    const topics = f.getAll("topics").join(", ");
    const urgency = String(f.get("urgency") || "");
    const name = String(f.get("name") || "").trim();
    const organisation = String(f.get("organisation") || "").trim();
    const ref = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    const subj = `${subject} #${ref}${urgency ? ` · ${urgency}` : ""}`;
    const head = [topics && `${t.topics} ${topics}`, urgency && `${t.urgency} ${urgency}`].filter(Boolean);
    const who = [name, organisation, from].filter(Boolean).join(" · ");
    const body = [...head, ...(head.length ? [""] : []), situation, "", who].join("\n");
    draft.current = `mailto:${email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;

    if (!formKey) { location.href = draft.current; return false; }
    setState("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: formKey, subject: subj, from_name: name || from, name, organisation, email: from, topics, urgency, message: situation, ticket: ref, botcheck: f.get("botcheck") ? true : "" }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw new Error(j.message || r.status);
      setSent({ ref, from, topics, urgency });
      setState("sent");
      playPaid();
      return true;
    } catch {
      setState("failed");
      return false;
    }
  };

  if (state === "closed") {
    return (
      <div id="billet" ref={opener} className="tkt-opener">
        <GlyphButton href={mailto} label={t.button} onClick={(e) => { e.preventDefault(); open(); }} />
      </div>
    );
  }

  return (
    <div id="billet" className="tkt" role="region" aria-labelledby="tkt-t">
      <div className="tkt-head">
        <span id="tkt-t" ref={title} tabIndex={-1} className="tkt-title">{sent ? t.sentTitle.replace("{ref}", sent.ref) : t.title}</span>
        <button type="button" className="tkt-x" onClick={close} aria-label={t.close}><X size={18} aria-hidden="true" /></button>
      </div>
      {sent ? (
        <div className="tkt-sent" role="status">
          <div className="tkt-rcpt">
            <svg className="tkt-glyph" width="20" height="20" viewBox="0 0 18 18" aria-hidden="true">
              <circle className="tkt-disc" cx="9" cy="9" r="9" />
              <path className="tkt-tick" d="M5.4 9.3l2.4 2.3 4.8-5" pathLength={1} />
            </svg>
            <span className="tkt-ref">#{sent.ref}</span>
            <span className="tkt-arg">{[sent.topics, sent.urgency].filter(Boolean).join(" · ") || t.title}</span>
            <span className="tkt-badge">{t.sentBadge}</span>
          </div>
          <p>{t.sentBody.replace("{email}", sent.from)}</p>
        </div>
      ) : (
        <form
          ref={form}
          className="tkt-form"
          noValidate
          // Enter in a one-line field runs the same commit as the slide handle
          onSubmit={(e) => { e.preventDefault(); form.current?.querySelector<HTMLElement>(".sld-grip")?.click(); }}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || !(e.target as HTMLElement).matches("input:not([type=checkbox]):not([type=radio])")) return;
            e.preventDefault();
            form.current?.querySelector<HTMLElement>(".sld-grip")?.click();
          }}
        >
          <fieldset>
            <legend>{t.topics}</legend>
            <div className="tkt-chips">
              {t.topicList.map((x, i) => (
                <label key={x} className="tkt-chip"><input ref={i === 0 ? first : undefined} type="checkbox" name="topics" value={x} onChange={() => playGlint(0.8)} /><span>{x}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{t.urgency}</legend>
            <div className="tkt-chips">
              {t.urgencyList.map((x) => (
                <label key={x} className="tkt-chip"><input type="radio" name="urgency" value={x} onChange={() => playGlint(0.8)} /><span>{x}</span></label>
              ))}
            </div>
          </fieldset>
          <label className="tkt-field">
            <span>{t.situation}</span>
            <textarea name="message" rows={3} placeholder={t.situationHint} aria-invalid={!!err.situation} aria-describedby={err.situation ? "tkt-e1" : undefined} onInput={() => err.situation && setErr({ ...err, situation: undefined })} />
            {err.situation && <em id="tkt-e1" className="tkt-err">{err.situation}</em>}
          </label>
          <label className="tkt-field">
            <span>{t.email}</span>
            <input name="email" type="email" autoComplete="email" placeholder={t.emailHint} aria-invalid={!!err.email} aria-describedby={err.email ? "tkt-e2" : undefined} onInput={() => err.email && setErr({ ...err, email: undefined })} />
            {err.email && <em id="tkt-e2" className="tkt-err">{err.email}</em>}
          </label>
          <div className="tkt-row">
            <label className="tkt-field">
              <span>{t.name}</span>
              <input name="name" autoComplete="name" />
            </label>
            <label className="tkt-field">
              <span>{t.org}</span>
              <input name="organisation" autoComplete="organization" />
            </label>
          </div>
          <input type="checkbox" name="botcheck" className="tkt-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {state === "failed" && <p className="tkt-err" role="alert">{t.failed} <a href={draft.current}>{email}</a>.</p>}
          <SlideConfirm label={t.send} name={t.sendName} busyLabel={t.sending} check={validate} onConfirm={send} />
        </form>
      )}
    </div>
  );
}
