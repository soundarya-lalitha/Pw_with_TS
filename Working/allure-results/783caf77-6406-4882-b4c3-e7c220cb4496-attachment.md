# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - img "Lumin Lending" [ref=e6]
    - heading "Lumin Lending Onboarding" [level=2] [ref=e7]
    - paragraph [ref=e8]: Welcoming new loan officers.
  - main [ref=e9]:
    - generic [ref=e10]:
      - heading "Sign in" [level=1] [ref=e11]
      - paragraph [ref=e12]: Welcome back. Pick how you'd like to sign in.
      - group "Sign-in method" [ref=e13]:
        - button "Password" [pressed] [ref=e14]
        - button "Magic link" [ref=e15]
      - generic [ref=e16]:
        - generic [ref=e17]:
          - generic [ref=e18]: Email address
          - textbox "Email address" [active] [ref=e19]:
            - /placeholder: you@luminlending.com
        - generic [ref=e20]:
          - generic [ref=e21]:
            - generic [ref=e22]: Password
            - link "Forgot password?" [ref=e23] [cursor=pointer]:
              - /url: /forgot-password
          - textbox "Password" [ref=e24]:
            - /placeholder: Enter your password
        - button "Sign in" [disabled] [ref=e26]
      - paragraph [ref=e28]: New to Lumin? Your recruiter can get you set up.
      - paragraph [ref=e29]: Lumin Lending © 2026
```