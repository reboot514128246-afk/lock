[CRITICAL/HIGH] Stored Cross-Site Scripting (XSS) in CheckboxInput component via placeholderHTML
Vulnerable Code
src/ui/input/checkbox_input.jsx:38 — CheckboxInput.render()

Root Cause
The `CheckboxInput` component uses `dangerouslySetInnerHTML` to render the `placeholderHTML` prop without any sanitization. This allows an attacker to inject and execute arbitrary JavaScript if they can control the `placeholderHTML` value.

Attack Path
1. Attacker (or a developer using the library) configures `Auth0Lock` with the `additionalSignUpFields` option.
2. An additional field of type `checkbox` is added, with a malicious `placeholderHTML` value, such as `<img src=x onerror=alert(1)>`.
3. When a user opens the Sign Up screen of the Lock widget, the `SignUpPane` renders the additional fields.
4. The `CheckboxInput` component is rendered with the malicious `placeholderHTML`.
5. The malicious HTML is injected into the DOM via `dangerouslySetInnerHTML`.
6. Result: Arbitrary JavaScript is executed in the user's browser.

PoC
```bash
./run_poc.sh
```
# Expected output:
# PASS src/__tests__/xss_reproduction.test.jsx
#   CheckboxInput XSS Vulnerability
#     ✓ should sanitize placeholderHTML to prevent XSS

The test confirms that the `onerror` attribute (and other malicious HTML) is correctly removed by `DOMPurify`.

Impact
Critical/High. Arbitrary JavaScript execution in the context of the authentication widget can lead to credential theft, session hijacking, and complete compromise of the authentication process for the affected users.

Fix
Import `DOMPurify` and sanitize the `placeholderHTML` string before passing it to `dangerouslySetInnerHTML` in `src/ui/input/checkbox_input.jsx`.

Status
CONFIRMED
