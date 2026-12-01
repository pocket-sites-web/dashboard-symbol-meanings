// Tidies owner's-manual text scraped into data/lights.json before it is shown:
// web-manual navigation junk, repeated "(if equipped)" labels, dangling cross-references
// ("(See.", "refer to More Details.") and sentences cut off mid-word by the scraper.
export function cleanMeaning(raw: string): string {
  let t = (raw || '').replace(/\s+/g, ' ').trim();
  t = t.split('-->')[0];                                   // web manual menu pasted after the text
  let equipped = false;
  t = t.replace(/^(\s*\((if equipped|if so equipped)\)\s*:?\s*)+/i, () => { equipped = true; return ''; });
  t = t.replace(/^(\s*\((red|yellow|amber|green|white|blue|grey|gray|orange) colou?r\)\s*)+/i, '');
  t = t.replace(/\(\s*[“"][^”"]*[”"]\s*(page|p\.)\s*[\d-]+\s*\)\.?/gi, '');   // ( “VDC switch” page 524)
  t = t.replace(/\(\s*See[^)]*\)\.?/gi, '');                // (See “Automatic brake hold” on page 5-40.)
  t = t.replace(/\(\s*See\b.*$/i, '');                      // "(See." or "(See “Automatic." cut off
  t = t.replace(/\(\s*[“"][^)]*$/, '');                     // "( “All-Wheel" cut off
  t = t.replace(/\s*\([^()]*\brefer to\b[^()]*\)/gi, '');   // (For more details, refer to More Details )
  // Sentences that only point to another manual section ("For more details, refer to Seat belts.").
  t = t.replace(/(^|[.!?]\s+)[^.!?]*\b(refer to|see the|see page)\b[^.!?]*([.!?]|$)/gi, '$1');
  t = t.replace(/\s*[■❈•]\s*/g, '. ');
  t = t.replace(/(\d)\s*~\s*(\d)/g, '$1 to $2');
  t = t.replace(/\*\d+/g, '');                              // Toyota footnote markers "*1"
  t = t.replace(/\)\s+For (more )?(details|information)[^.]*\.?/gi, ')');
  t = t.replace(/^\(([^()]{3,40})\)\s*:?\s*/, (_, x: string) => `${x[0].toUpperCase()}${x.slice(1)}: `); // "(Plug-in hybrid vehicle) This…"
  t = t.replace(/\(\s*\)/g, '').replace(/\s+([,.;:])/g, '$1').replace(/([.:;])\1+/g, '$1').replace(/\.\s*:/g, '.').replace(/\s+/g, ' ').trim();
  t = t.replace(/^[.:;,\s]+/, '');
  // Drop a trailing fragment the scraper cut mid-sentence.
  if (t && !/[.!?)”"]$/.test(t)) {
    const end = Math.max(t.lastIndexOf('. '), t.lastIndexOf('! '), t.lastIndexOf('? '));
    t = end > 40 ? t.slice(0, end + 1) : t.replace(/[,;:\s]+$/, '') + '.';
  }
  if (t) t = t[0].toUpperCase() + t.slice(1);
  return equipped && t ? `If equipped: ${t}` : t;
}
