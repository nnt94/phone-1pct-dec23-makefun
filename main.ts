// Phone at 1%: The Funniest Excuse — make.fun entry "The Kingdom
// Can Guess Its Own Password".
// Live verify 15:14 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 17, paid places 1, pot $2.00,
// R1 cutoff 15:03 VN 24/12, deadline 15:03 VN 26/12. Program
// writes ONE funny English line of at most 140 characters to
// /output/entry.txt (kit RULES.txt gate: UTF-8, 1-140 chars, not
// only white space): the phone's excuse for dying at 1%.
// Field scan: 20 readable titles at build time. Crowded motifs to
// avoid: tell my charger I loved him/her, nobody brought the
// charger, thanked the charger, choosing peace, ghosting you
// both, airplane mode for my soul, escaping not dying, died as I
// lived overworked, one percent bargain/leverage, blame the
// gas-station cable, warned you at 20/10/5 with the charger waved
// like a defibrillator, die at 2% like a professional. Also avoid
// the phone-3pct-dec22 call-centre hold menu (panic press 1,
// shaking press 2, die in the order received).
// Ten candidates, each a different comedy mechanism, exact counts:
//  1. town crier (95): I've read you 214 login codes like a town
//     crier; at 1%, the kingdom can guess its own password.
//  2. snooze revenge (115): You snoozed me nine times this
//     morning; at 1%, consider this my snooze button, and I'm
//     not waking for your meeting.
//  3. maps voice (114): I've said 'recalculating' through 400
//     wrong turns without judging you; at 1%, you and the
//     highway can work it out.
//  4. face ID (100): I know your 3 a.m. face, your toothpaste
//     face and your crying face; at 1%, even I need to look away.
//  5. day off (108): This 1% is my first day off since 2023:
//     I've booked a drawer, no signal, and absolutely no
//     two-factor codes.
//  6. muted chats (83): You muted 38 group chats but kept me
//     awake for every one; at 1%, I'm muting myself.
//  7. hotel checkout (102): Checkout was at 20%: you stayed,
//     ran the brightness at full and tipped in pocket lint, so
//     I'm leaving.
//  8. babysitter (107): I babysat your ex's profile for three
//     hours at full brightness; my shift ends at 1%, so find
//     another adult.
//  9. witness protection (106): I saw what you searched at
//     2 a.m.; at 1%, I'm entering witness protection before you
//     open incognito again.
// 10. postponed update (108): You postponed my update 31 times,
//     so at 1% I'm installing darkness now; restart time is none
//     of my business.
// Picked #1: the phone as medieval town crier for two-factor
// codes is a job nobody thanks it for, the count makes the
// grievance measurable, and the punchline demotes the owner to a
// kingdom locked out of itself. No charger, no peace, no
// ghosting, no bargain, no hold menu.
// Revision pass (23/12/2026): the 95-char draft named the job but
// not its range, so the grievance sounded like one account. The
// final line spends the spare characters on the span of the
// rounds — "bank to that app you open twice a year" (95 to 135
// characters, still under 140) — because everyone has that one
// app whose password only the phone remembers, which is exactly
// why the kingdom is locked out when it dies. Rejected in the
// same pass: adding "email" as a third stop (141 characters, over
// the gate), and ending "guess the password yourselves" (loses
// the kingdom image the title carries).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I've read you 214 login codes like a town crier, bank to that app you open twice a year; at 1%, the kingdom can guess its own password.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
const LIMIT = 140;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
