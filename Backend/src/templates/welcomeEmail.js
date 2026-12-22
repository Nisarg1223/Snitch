import emailAssets from '../config/emailAssets.js';

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function welcomeEmail(fullname = 'there') {
  const safeName = escapeHtml(
    String(fullname ?? 'there').trim() || 'there'
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Welcome to SNITCH</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-shell {
        padding: 0 !important;
      }
      .email-container {
        width: 100% !important;
      }
      .pad-x {
        padding-left: 20px !important;
        padding-right: 20px !important;
      }
      .diptych-left {
        display: block !important;
        width: 100% !important;
        padding: 0 0 6px 0 !important;
      }
      .diptych-right {
        display: block !important;
        width: 100% !important;
        padding: 0 !important;
      }
      .greeting-h1 {
        font-size: 26px !important;
      }
      .masthead-logo {
        font-size: 22px !important;
        letter-spacing: 6px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #000000; color: #f4f2ee; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <!-- Inbox preview text -->
  <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden; mso-hide: all;">
    You're in. Fresh fits, bold expressions and everyday essentials made to stand out.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-shell" style="background-color: #000000; padding: 28px 0;">
    <tr>
      <td align="center">

        <!-- Main 600px Zine Container -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width: 600px; max-width: 100%; background-color: #0a0a0a;">

          <!-- Masthead -->
          <tr>
            <td class="pad-x" style="padding: 26px 28px 20px 28px; border-bottom: 1px solid #1f1f1f;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <span class="masthead-logo" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 24px; font-weight: 900; letter-spacing: 7px; color: #f4f2ee; line-height: 1;">
                      SNITCH
                    </span>
                  </td>
                  <td align="right" valign="middle">
                    <span style="font-family: 'Courier New', Courier, monospace; font-size: 11px; letter-spacing: 1.5px; color: #7a7a7a; text-transform: uppercase;">
                      New Member
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting Copy -->
          <tr>
            <td class="pad-x" style="padding: 36px 28px 30px 28px; text-align: left;">
              <h1 class="greeting-h1" style="margin: 0 0 12px 0; font-size: 30px; font-weight: 700; letter-spacing: -0.4px; color: #f4f2ee; line-height: 1.15;">
                Hey ${safeName},
              </h1>
              <p style="margin: 0 0 14px 0; font-size: 13px; font-weight: 700; letter-spacing: 1.6px; color: #f4f2ee; text-transform: uppercase; line-height: 1.4;">
                Thanks for joining the Snitch family.
              </p>
              <p style="margin: 0; max-width: 460px; font-size: 15px; font-weight: 400; color: #a8a8a8; line-height: 1.6;">
                Your style journey starts here. Explore fresh fits, bold expressions and everyday essentials made to stand out.
              </p>
            </td>
          </tr>

          <!-- Full-Bleed Hero Illustration -->
          <tr>
            <td style="padding: 0 0 6px 0; font-size: 0; line-height: 0;">
              <img
                src="${emailAssets.hero}"
                alt="SNITCH Streetwear Hero Illustration"
                width="600"
                style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
              />
            </td>
          </tr>

          <!-- Two-Column Diptych (Images 2 & 3) -->
          <tr>
            <td style="padding: 0 0 6px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="50%" valign="top" class="diptych-left" style="padding-right: 3px; font-size: 0; line-height: 0;">
                    <img
                      src="${emailAssets.illustrationOne}"
                      alt="SNITCH Graphic Illustration One"
                      width="297"
                      style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                    />
                  </td>
                  <td width="50%" valign="top" class="diptych-right" style="padding-left: 3px; font-size: 0; line-height: 0;">
                    <img
                      src="${emailAssets.illustrationTwo}"
                      alt="SNITCH Graphic Illustration Two"
                      width="297"
                      style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                    />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Full-Bleed Centerpiece (Image 4) -->
          <tr>
            <td style="padding: 0; font-size: 0; line-height: 0;">
              <img
                src="${emailAssets.illustrationThree}"
                alt="SNITCH Graphic Illustration Three"
                width="600"
                style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
              />
            </td>
          </tr>

          <!-- Clean Editorial CTA Strip -->
          <tr>
            <td class="pad-x" style="padding: 34px 28px; text-align: left; background-color: #0a0a0a;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" align="left">
                    <p style="margin: 0; font-size: 13px; color: #8c8c8c; line-height: 1.5;">
                      Ready to pick your first fit?
                    </p>
                  </td>
                  <td valign="middle" align="right">
                    <a
                      href="http://localhost:5173"
                      target="_blank"
                      style="display: inline-block; background-color: #f4f2ee; color: #0a0a0a; font-size: 12px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; text-decoration: none; padding: 12px 24px;"
                    >
                      Shop Now
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Full-Bleed Closing Illustration (Image 5) -->
          <tr>
            <td style="padding: 0; font-size: 0; line-height: 0;">
              <img
                src="${emailAssets.closing}"
                alt="SNITCH Closing Brand Illustration"
                width="600"
                style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
              />
            </td>
          </tr>

          <!-- Minimal Colophon Footer -->
          <tr>
            <td class="pad-x" style="padding: 30px 28px 34px 28px; background-color: #0a0a0a; border-top: 1px solid #1f1f1f; text-align: left;">
              <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 700; letter-spacing: 1.8px; color: #f4f2ee; text-transform: uppercase; line-height: 1.5;">
                Stay bold. Stay original. Stay Snitch.
              </p>
              <p style="margin: 0 0 22px 0; font-size: 13px; color: #8c8c8c; line-height: 1.5;">
                Welcome to the family.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top: 1px solid #1a1a1a;">
                <tr>
                  <td style="padding-top: 16px; font-family: 'Courier New', Courier, monospace; font-size: 10px; color: #5c5c5c; letter-spacing: 0.6px; line-height: 1.6;">
                    SNITCH &mdash; Sent because you signed up for an account.<br />
                    &copy; 2026 SNITCH. All rights reserved.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
}
