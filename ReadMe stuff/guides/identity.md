[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Authentication and Access Control

**How will the application identify users and decide what each can do?**

Authentication establishes who is making a request. Authorisation determines what that caller may do to a particular resource. Review both the permitted path and expected denials.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Libraries and frameworks](#libraries-and-frameworks) | [Better Auth](#better-auth) · [Spring Security](#spring-security) |
| [Token format](#token-format) | [JWT](#jwt) |

> **Try this with a coding assistant**
>
> Make a permissions table for a shared document. Include visitors, viewers, editors and editors from another workspace. Map each decision to a server check and a test using disposable accounts. Use no production data.

For review criteria, use the [OWASP authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) and [authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) guides.

## Libraries and frameworks

### Better Auth

**Authentication framework** · Let people sign in and keep track of who is using the app as they move between pages.

**How it works** · After sign-in the app can recognise the visitor through a session, a temporary record of their visit. Opening a private notebook still needs another check. Is that person a member of this notebook? Sign out and the next request should ask them to sign in again.

**Technical detail** · Better Auth provides authentication and session handling for TypeScript applications. An authenticated session identifies a caller. The application still decides which resources the caller may access.

**Example** · After sign-in, a shared notebook looks up the current session on the server and checks notebook membership before returning private notes.

**Verify** · Sign out, revisit a private URL and try a valid account from a different workspace. Confirm both paths withhold the notes.

[Reference](https://www.better-auth.com/docs/introduction) · [↑ Contents](#contents)

### Spring Security

**Java security framework** · Set rules in a Java app for who can open a page or carry out a particular action.

**How it works** · A writer can read a draft while an editor can approve it. Even an editor may work for only one publication. Check both the person’s role and the publication that owns the draft before saving changes. Keep the rule in the service so it applies however the request arrives.

**Technical detail** · Spring Security supports authentication and access decisions at the request and method levels. Define both broad permissions and the resource-specific rules needed by the domain.

**Example** · An editor may update posts belonging to their publication. Require the editing permission and check publication membership before saving.

**Verify** · Cover an anonymous visitor, a reader, an editor from a different publication and an authorised editor. Verify denied requests leave the record unchanged.

[Reference](https://docs.spring.io/spring-security/reference/) · [↑ Contents](#contents)

## Token format

### JWT

**Token format** · Pass a signed set of statements between services so the receiving app can check who issued it and who it was meant for.

**How it works** · Think of an event pass with a venue, an organiser and an expiry time. A trusted verifier checks the signature and those details. Your app still decides which reports this person may open. A signature alone leaves the contents readable, so private information needs separate protection.

**Technical detail** · JSON Web Tokens carry claims between systems. For signed tokens, use a maintained verifier with an explicit algorithm policy, trusted keys and the expected issuer, audience and validity window. Signed claims may be readable.

**Example** · A reporting API accepts an access token intended for that API. After verification, it checks whether the subject may read the requested report.

**Verify** · In an isolated test, reject expired tokens and tokens for a different audience. Verify that a valid token alone cannot grant access to someone else’s report.

[Reference](https://www.rfc-editor.org/rfc/rfc8725.html) · [↑ Contents](#contents)

## Before release

- [SEC-01 · Protect locally managed passwords with Argon2id](../checklists/production-readiness.md#sec-01-protect-locally-managed-passwords-with-argon2id)
- [SEC-02 · Keep private API keys on the server](../checklists/production-readiness.md#sec-02-keep-private-api-keys-on-the-server)
- [SEC-03 · Enforce access rules on every request](../checklists/production-readiness.md#sec-03-enforce-access-rules-on-every-request)
- [SEC-06 · Secure browser session cookies](../checklists/production-readiness.md#sec-06-secure-browser-session-cookies)

[Handbook](../README.md) · [Backend and APIs](backend.md) · [Testing and Quality](testing.md)
