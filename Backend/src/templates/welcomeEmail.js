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
  ).toUpperCase();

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
        padding: 12px 6px !important;
      }
      .email-container {
        width: 100% !important;
        border-radius: 14px !important;
      }
      .email-pad {
        padding-left: 18px !important;
        padding-right: 18px !important;
      }
      .brand-wordmark {
        font-size: 32px !important;
        letter-spacing: 8px !important;
      }
      .greeting-title {
        font-size: 24px !important;
      }
      .pillar-cell {
        display: block !important;
        width: 100% !important;
        padding: 8px 0 !important;
        border-right: 0 !important;
        border-bottom: 1px solid #242424 !important;
      }
      .pillar-cell-last {
        display: block !important;
        width: 100% !important;
        padding: 8px 0 0 0 !important;
        border-bottom: 0 !important;
      }
      .gallery-col {
        display: block !important;
        width: 100% !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-bottom: 12px !important;
      }
      .gallery-col-last {
        display: block !important;
        width: 100% !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-bottom: 0 !important;
      }
      .closing-tagline {
        font-size: 13px !important;
        letter-spacing: 1.5px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #070707; font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; color: #f5f5f5; -webkit-font-smoothing: antialiased;">
  <!-- Hidden Preheader Text for Inbox Preview -->
  <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden; mso-hide: all;">
    Your style journey starts here. Fresh fits, bold expressions &amp; everyday essentials made to stand out.
  </div>

  <!-- Outer Canvas -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-shell" style="background-color: #070707; padding: 36px 14px;">
    <tr>
      <td align="center">

        <!-- Main Card Container -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width: 600px; max-width: 100%; background-color: #101010; border: 1px solid #262626; border-radius: 18px; overflow: hidden;">

          <!-- Top Brand Accent Stripe -->
          <tr>
            <td style="height: 4px; background: linear-gradient(90deg, #ff9900 0%, #ffbb33 50%, #ff9900 100%); background-color: #ff9900; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <!-- Editorial Branded Header -->
          <tr>
            <td class="email-pad" align="center" style="padding: 36px 32px 26px 32px; background-color: #0c0c0c; border-bottom: 1px solid #1f1f1f;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <span class="brand-wordmark" style="font-family: 'Trebuchet MS', 'Arial Black', 'Segoe UI', Arial, sans-serif; font-size: 38px; font-weight: 900; letter-spacing: 12px; color: #ffffff; line-height: 1; display: inline-block; padding-left: 12px;">
                      SNITCH<span style="color: #ff9900; letter-spacing: 0;">.</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top: 12px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="32" valign="middle" style="font-size: 0; line-height: 0;">
                          <div style="height: 1px; background-color: #3a3a3a; width: 32px;"></div>
                        </td>
                        <td style="padding: 0 12px; font-size: 10px; font-weight: 600; letter-spacing: 3px; color: #8c8c8c; text-transform: uppercase;">
                          STREETWEAR &nbsp;&bull;&nbsp; INDIA
                        </td>
                        <td width="32" valign="middle" style="font-size: 0; line-height: 0;">
                          <div style="height: 1px; background-color: #3a3a3a; width: 32px;"></div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Personalized Greeting Block -->
          <tr>
            <td class="email-pad" style="padding: 34px 32px 26px 32px; text-align: left; background-color: #101010;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 16px;">
                <tr>
                  <td style="background-color: #1f1708; border: 1px solid #4d3300; border-radius: 999px; padding: 5px 14px;">
                    <span style="font-size: 10px; font-weight: 700; letter-spacing: 2px; color: #ffaa22; text-transform: uppercase;">
                      WELCOME TO THE CLUB
                    </span>
                  </td>
                </tr>
              </table>

              <h1 class="greeting-title" style="margin: 0 0 8px 0; font-size: 28px; font-weight: 800; letter-spacing: 0.5px; color: #ffffff; line-height: 1.2;">
                HEY ${safeName},
              </h1>

              <p style="margin: 0 0 14px 0; font-size: 13px; font-weight: 700; letter-spacing: 1.8px; color: #ff9900; line-height: 1.4; text-transform: uppercase;">
                THANKS FOR JOINING THE SNITCH FAMILY.
              </p>

              <p style="margin: 0; font-size: 15px; font-weight: 400; color: #b8b8b8; line-height: 1.65;">
                Your style journey starts here. Explore fresh fits, bold expressions and everyday essentials made to stand out.
              </p>
            </td>
          </tr>

          <!-- Main Hero Illustration (Cloudinary image 1) -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 22px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #262626; border-radius: 12px; overflow: hidden; background-color: #161616;">
                <tr>
                  <td>
                    <img
                      src="${emailAssets.hero}"
                      alt="SNITCH Streetwear Hero Illustration"
                      width="536"
                      style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                    />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Editorial Brand Pillar Strip -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #151515; border: 1px solid #242424; border-radius: 10px;">
                <tr>
                  <td width="33.33%" align="center" class="pillar-cell" style="padding: 13px 8px; border-right: 1px solid #242424;">
                    <span style="font-size: 10px; font-weight: 700; letter-spacing: 1.8px; color: #e5e5e5; text-transform: uppercase;">
                      <span style="color: #ff9900;">&#9679;</span>&nbsp; FRESH DROPS
                    </span>
                  </td>
                  <td width="33.33%" align="center" class="pillar-cell" style="padding: 13px 8px; border-right: 1px solid #242424;">
                    <span style="font-size: 10px; font-weight: 700; letter-spacing: 1.8px; color: #e5e5e5; text-transform: uppercase;">
                      <span style="color: #ff9900;">&#9679;</span>&nbsp; BOLD FITS
                    </span>
                  </td>
                  <td width="33.33%" align="center" class="pillar-cell-last" style="padding: 13px 8px;">
                    <span style="font-size: 10px; font-weight: 700; letter-spacing: 1.8px; color: #e5e5e5; text-transform: uppercase;">
                      <span style="color: #ff9900;">&#9679;</span>&nbsp; EXPRESS DELIVERY
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Gallery Section Header -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 14px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-size: 11px; font-weight: 700; letter-spacing: 2.2px; color: #8c8c8c; text-transform: uppercase;">
                    INSIDE THE SNITCH VIBE
                  </td>
                  <td align="right" style="font-size: 11px; color: #ff9900; letter-spacing: 1px;">
                    01 &mdash; 03
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Illustration Gallery: Row 1 (Images 2 & 3) -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 14px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="50%" valign="top" class="gallery-col" style="padding-right: 7px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #262626; border-radius: 12px; overflow: hidden; background-color: #161616;">
                      <tr>
                        <td>
                          <img
                            src="${emailAssets.illustrationOne}"
                            alt="SNITCH Graphic Illustration One"
                            width="261"
                            style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                          />
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="50%" valign="top" class="gallery-col-last" style="padding-left: 7px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #262626; border-radius: 12px; overflow: hidden; background-color: #161616;">
                      <tr>
                        <td>
                          <img
                            src="${emailAssets.illustrationTwo}"
                            alt="SNITCH Graphic Illustration Two"
                            width="261"
                            style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                          />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Illustration Gallery: Row 2 (Image 4) -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 30px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #262626; border-radius: 12px; overflow: hidden; background-color: #161616;">
                <tr>
                  <td>
                    <img
                      src="${emailAssets.illustrationThree}"
                      alt="SNITCH Graphic Illustration Three"
                      width="536"
                      style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                    />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td class="email-pad" align="center" style="padding: 0 32px 34px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="border-radius: 999px; background-color: #ff9900;">
                    <a
                      href="http://localhost:5173"
                      target="_blank"
                      style="display: inline-block; padding: 14px 34px; font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 2px; color: #0a0a0a; text-decoration: none; text-transform: uppercase; border-radius: 999px;"
                    >
                      EXPLORE SNITCH &nbsp;&rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Closing Branded Illustration (Cloudinary image 5) -->
          <tr>
            <td class="email-pad" style="padding: 0 32px 28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #262626; border-radius: 12px; overflow: hidden; background-color: #161616;">
                <tr>
                  <td>
                    <img
                      src="${emailAssets.closing}"
                      alt="SNITCH Closing Brand Illustration"
                      width="536"
                      style="display: block; width: 100%; max-width: 100%; height: auto; border: 0;"
                    />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Editorial Sign-Off & Footer -->
          <tr>
            <td class="email-pad" style="padding: 28px 32px 34px 32px; text-align: center; background-color: #0b0b0b; border-top: 1px solid #1f1f1f;">
              <p class="closing-tagline" style="margin: 0 0 8px 0; font-size: 14px; font-weight: 800; letter-spacing: 2.5px; color: #ffffff; line-height: 1.5; text-transform: uppercase;">
                STAY BOLD. STAY ORIGINAL. STAY SNITCH.
              </p>
              <p style="margin: 0 0 22px 0; font-size: 14px; color: #ff9900; font-weight: 500; line-height: 1.5;">
                Welcome to the family.
              </p>
              <div style="width: 48px; height: 1px; background-color: #2e2e2e; margin: 0 auto 18px auto;"></div>
              <p style="margin: 0 0 6px 0; font-size: 11px; color: #6f6f6f; letter-spacing: 0.4px; line-height: 1.5;">
                You&#39;re receiving this email because you created a SNITCH account.
              </p>
              <p style="margin: 0; font-size: 11px; color: #525252; letter-spacing: 1px;">
                &copy; 2026 SNITCH. ALL RIGHTS RESERVED.
              </p>
            </td>
          </tr>

        </table>
        <!-- /Main Card Container -->

      </td>
    </tr>
  </table>
</body>
</html>`;
}
