# AISB

## Contact form email

The contact form sends messages through Gmail SMTP to `aiinsmallbusiness@gmail.com`.
Enable 2-Step Verification for that Google account, then create an app password from
the Google Account security settings. Set `GMAIL_ADDRESS` and `GMAIL_APP_PASSWORD` in
`.env.local` for local development and in your hosting provider's environment variables
for production. Use the 16-character app password, not your regular Google password;
spaces in the app password are ignored.

See `.env.example` for the variable names.
