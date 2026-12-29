import { EMAIL_LOGO } from "./email-logo";

type Message = { nombre: string; correo: string; mensaje: string };

const NAVY = "#304057";
// Same blue as the site's navbar. Gmail's dark mode recolors plain backgrounds
// but leaves gradients alone, hence the one-color gradient.
const NAVY_FILL = `background-color:${NAVY};background-image:linear-gradient(${NAVY},${NAVY});`;
const SLATE = "#6a7c89";
const CREAM = "#ece7e4";
// Email apps rarely load web fonts: these are the closest ones they all have
const SERIF = "'EB Garamond', Garamond, Georgia, 'Times New Roman', serif";
const SANS = "Raleway, 'Helvetica Neue', Helvetica, Arial, sans-serif";

/** Visitors write these values: they must never be read as HTML. */
const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Email the clinic receives from the contact form (tables and inline styles for email apps). */
export function contactEmail({ nombre, correo, mensaje }: Message) {
  const name = escape(nombre);
  const email = escape(correo);
  const subject = `Contacto web: ${nombre}`;
  const reply = `mailto:${encodeURIComponent(correo)}?subject=${encodeURIComponent("Dr. Víctor Vázquez | Respuesta a tu mensaje")}`;
  const label = `margin:0 0 4px;font-family:${SANS};font-size:12px;line-height:16px;letter-spacing:1.5px;text-transform:uppercase;color:${SLATE};`;

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(subject)}</title>
<style>
/* Keeps the white footer text white in Gmail's dark mode ("u + .body" only matches Gmail) */
u + .body .gmail-screen { background: #000; mix-blend-mode: screen; }
u + .body .gmail-difference { background: #000; mix-blend-mode: difference; }
</style>
</head>
<body class="body" style="margin:0;padding:0;background-color:#eef0f2;">
<div style="display:none;max-height:0;overflow:hidden;">${name} escribió desde el sitio web.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef0f2">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#fcfcfc;" bgcolor="#fcfcfc">
<tr><td align="center" bgcolor="${NAVY}" style="${NAVY_FILL}padding:28px 24px;">
<img src="cid:logo" width="180" height="79" alt="Víctor Vázquez, cirujano plástico" style="display:block;border:0;color:${CREAM};font-family:${SERIF};font-size:22px;">
</td></tr>
<tr><td style="padding:40px 32px 8px;">
<h1 style="margin:0;font-family:${SERIF};font-size:36px;line-height:40px;font-weight:normal;color:${NAVY};">Nuevo <em>mensaje</em></h1>
<p style="margin:8px 0 0;font-family:${SANS};font-size:15px;line-height:22px;color:${SLATE};">Recibido desde el formulario de contacto del sitio web.</p>
</td></tr>
<tr><td style="padding:24px 32px 0;">
<p style="${label}">Nombre</p>
<p style="margin:0 0 20px;font-family:${SERIF};font-size:22px;line-height:28px;color:${NAVY};word-break:break-word;">${name}</p>
<p style="${label}">Correo</p>
<p style="margin:0 0 24px;font-family:${SANS};font-size:16px;line-height:24px;word-break:break-word;"><a href="${reply}" style="color:${NAVY};text-decoration:underline;">${email}</a></p>
</td></tr>
<tr><td style="padding:0 32px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td bgcolor="${CREAM}" style="background-color:${CREAM};padding:24px;">
<p style="${label}">Mensaje</p>
<p style="margin:8px 0 0;font-family:${SANS};font-size:16px;line-height:26px;color:${NAVY};word-break:break-word;">${escape(mensaje).replace(/\r?\n/g, "<br>")}</p>
</td></tr>
</table>
</td></tr>
<tr><td align="center" bgcolor="${NAVY}" style="${NAVY_FILL}padding:18px 24px;font-family:${SANS};font-size:12px;line-height:18px;color:#ffffff;">
<div class="gmail-screen"><div class="gmail-difference">Dr. Víctor Manuel Vázquez Brambila &nbsp;|&nbsp; CMCPER 2479</div></div>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return {
    subject,
    html,
    // Shown by apps that do not display HTML
    text: `Nombre: ${nombre}\nCorreo: ${correo}\n\n${mensaje}`,
    attachments: [
      { filename: "logo.png", content: EMAIL_LOGO, content_type: "image/png", content_id: "logo" },
    ],
  };
}
