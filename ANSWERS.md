## Explain it

21. A `401` means the request has no valid authentication: the user has not logged in or the token is missing, malformed, or expired. A `403` means authentication succeeded, but the authenticated principal is not permitted to perform the action. For example, the API returns `401` when no Bearer token is provided and `403` when a logged-in student tries to create an event.

22. Argon2 hashes are salted and deliberately expensive, so an attacker should not be able to read Dara's password directly from `passwordHash` or compare SHA-256 hashes to infer it quickly. If users choose weak passwords, however, an attacker who obtains the database can still perform an offline guessing attack and may eventually recover one. Argon2 slows that attack and the salt prevents reuse of one precomputed hash table across users.

23. If the JWT payload is edited to change `role` to `ORGANISER`, the signature in the third JWT segment no longer matches. `JwtAuthGuard` verifies the signature and rejects a forged token with `401` before `RolesGuard` or an ownership check can authorize it. In the legitimate payload, `RolesGuard` obtains the role from the verified token and refuses students with `403`.

24. The Vue route guard and role checks improve the interface and prevent navigation or controls for users who do not meet a browser-side condition. They are not a security boundary because browser code and stored data can be changed or bypassed. The API must repeat authentication and authorization checks on every protected request.

25. A token in `localStorage` is sent with the app's API requests, but any JavaScript running in the application's origin can read it, so a successful XSS injection could steal it. An `httpOnly` cookie cannot be read by JavaScript and reduces that XSS risk, although the application must then use appropriate CSRF protection and cookie security options. The current Bearer-token design also avoids automatic cookie attachment and therefore does not introduce the standard CSRF behavior of cookie authentication.
