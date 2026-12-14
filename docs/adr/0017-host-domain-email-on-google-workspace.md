---
status: accepted
date: 2026-12-13
---
# Host ali@pakfro.dev on Google Workspace, keeping DNS at Porkbun

## Context and Problem Statement
The site publishes `ali@pakfro.dev` as its contact address (`cd-hire.jsx:34`, `cd-theme.jsx:430`), but the address was only a Porkbun forward. A forward can [receive but not send](https://kb.porkbun.com/article/67-hosted-email-vs-email-forwarding), so replies went out from a different, personal address. How can the owner send and reply as `ali@pakfro.dev` without a gap in incoming mail, and without breaking Pocket Professor, which sends its login codes through Resend from the same domain?

## Considered Options
* Gmail "Send mail as" through another provider's mail server
* Google Workspace
* Zoho Mail
* Porkbun email hosting
* iCloud+ custom email domain
* Fastmail

## Decision Outcome
Chosen option: "Google Workspace", because the new mailbox could be created and tested for sending while the old forward kept working, it needed no change to Resend's records or DMARC, and it uses the Gmail interface the owner already knows.

Why not the others:
* Gmail "Send mail as" for outside addresses [ends in January 2027](https://support.google.com/mail/answer/17101213?hl=en).
* Zoho Mail costs less, but means a separate app.
* Porkbun does not allow [one address to be both a forward and a mailbox](https://kb.porkbun.com/article/290-how-to-redirect-a-porkbun-hosted-email-account-to-another-email-address), so the forward would probably have had to go before the mailbox was tested (inferred from that page). Its DKIM setup also [configures DMARC](https://kb.porkbun.com/article/179-how-to-turn-on-dkim-dmarc), which Pocket Professor's mail shares.
* iCloud+ was dropped because the owner did not already pay for it.
* Fastmail costs more than Zoho and is not Gmail.

Scope: only email moved. DNS stays at Porkbun and the site stays on GitHub Pages ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)). Records after the change (public DNS, read 2026-12-13):

| Type | Host | Value | Used by |
|---|---|---|---|
| MX | root | `smtp.google.com`, priority 1 (replaced `fwd1` and `fwd2.porkbun.com`) | Workspace |
| TXT | root | `v=spf1 include:_spf.porkbun.com include:_spf.google.com ~all` | Workspace, Porkbun |
| TXT | `google._domainkey` | Workspace's DKIM public key | Workspace |
| TXT | `resend._domainkey` | Resend's DKIM public key (unchanged) | Pocket Professor |
| CNAME | `send` | Resend's sending host (unchanged) | Pocket Professor |
| TXT | `_dmarc` | `v=DMARC1; p=none;` (unchanged) | both |

### Consequences
* Good, because mail sent from `ali@pakfro.dev` passes SPF, DKIM and DMARC under the site's own domain (message headers, read by the owner 2026-12-13).
* Good, because Pocket Professor's sending records did not change, and a login code arrived after the switch (confirmed by the owner 2026-12-13).
* Bad, because the address now depends on a paid subscription. Google [suspends an account](https://knowledge.workspace.google.com/admin/getting-started/about-your-google-workspace-free-trial) whose trial ends without billing set up.
* Bad, because two mail senders share one domain. A domain can have only one root SPF record, so a new sender must be merged into it, and a stricter DMARC policy must be tested against both.
* Bad, because Porkbun's one-click tools ([Quick Setup](https://kb.porkbun.com/article/44-how-to-connect-domain-to-google-workspace-email), [Fix DNS](https://kb.porkbun.com/article/222-how-to-fix-your-porkbun-mx-records), Configure DMARC) can change these records. Edit them by hand.

## More Information
To go back to forwarding: restore the MX records `fwd1.porkbun.com` and `fwd2.porkbun.com`, both priority 1, and remove `smtp.google.com`.

`*.pakfro.dev` answers with a CNAME to `pixie.porkbun.com` (inferred from lookups of made-up names), so that answer means the record does not exist.

Evidence: public DNS for `pakfro.dev` before and after the change; the provider pages linked above, read 2026-12-13; `cd-hire.jsx:34`; `cd-theme.jsx:430`. No commit changed the site for this decision.
