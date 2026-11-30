import { Fragment, type ReactNode } from "react";

// Μικρός, ασφαλής μετατροπέας για το κείμενο των άρθρων:
// παράγραφοι, ### τίτλοι, λίστες (- / 1.), > παραθέματα, **έντονα**, *πλάγια*, [σύνδεσμοι](url).

function inline(text: string, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1]) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>);
    else if (m[3])
      out.push(
        <a key={k} href={m[4]} className="brush link-accent" target="_blank" rel="noopener noreferrer">
          {m[3]}
        </a>,
      );
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const nodes: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    const k = `l${nodes.length}`;
    nodes.push(
      <Tag key={k}>
        {list.items.map((it, i) => (
          <li key={i}>{inline(it, `${k}-${i}`)}</li>
        ))}
      </Tag>,
    );
    list = null;
  };

  blocks.forEach((b, i) => {
    const ul = b.match(/^- (.*)$/s);
    const ol = b.match(/^\d+\. (.*)$/s);
    if (ul || ol) {
      const ordered = Boolean(ol);
      if (list && list.ordered !== ordered) flush();
      if (!list) list = { ordered, items: [] };
      list.items.push((ul ?? ol)![1]);
      return;
    }
    flush();
    if (b.startsWith("### ")) nodes.push(<h3 key={i}>{inline(b.slice(4), `h${i}`)}</h3>);
    else if (b.startsWith("> ")) nodes.push(<blockquote key={i}>{inline(b.slice(2), `q${i}`)}</blockquote>);
    else nodes.push(<p key={i}>{inline(b, `p${i}`)}</p>);
  });
  flush();

  return <Fragment>{nodes}</Fragment>;
}
