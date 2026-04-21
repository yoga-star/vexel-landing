/**
 * Vexel Media — Portal email templates
 * All templates wrap content in the shared branded shell below.
 */

const BRAND_ORANGE = '#FF5B1F';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vexelmedia.in';

interface ShellOpts {
  preview?: string;
  workspaceName?: string;
  accent?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  bodyHtml: string;
}

export function shell({
  preview = '',
  workspaceName,
  accent = BRAND_ORANGE,
  ctaLabel,
  ctaUrl,
  bodyHtml,
}: ShellOpts): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Vexel Media</title>
  </head>
  <body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#fafafa;">
    <span style="display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;max-height:0;overflow:hidden;">${escape(preview)}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111111;border:1px solid rgba(255,255,255,0.08);border-radius:20px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;border-bottom:1px solid rgba(255,255,255,0.06);">
                <table role="presentation" width="100%"><tr>
                  <td style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#fafafa;letter-spacing:-0.01em;">Vexel<span style="color:${accent};">.</span></td>
                  ${workspaceName ? `<td align="right" style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(250,250,250,0.55);font-family:ui-monospace,monospace;">${escape(workspaceName)}</td>` : ''}
                </tr></table>
              </td>
            </tr>
            <tr>
              <td style="padding:36px 32px;line-height:1.55;color:#e5e5e5;font-size:15px;">
                ${bodyHtml}
                ${ctaLabel && ctaUrl ? `<div style="margin-top:32px;"><a href="${ctaUrl}" style="display:inline-block;background:${accent};color:#ffffff;text-decoration:none;padding:13px 22px;border-radius:999px;font-weight:500;font-size:14px;">${escape(ctaLabel)}</a></div>` : ''}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px;border-top:1px solid rgba(255,255,255,0.06);font-size:12px;color:rgba(250,250,250,0.45);">
                Sent by Vexel Media · <a href="${SITE}" style="color:rgba(250,250,250,0.65);text-decoration:none;">vexelmedia.in</a><br/>
                Reply to this email to reach us directly.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function escape(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c] as string));
}

// ---------- Templates ----------

export function tplPostAwaitingApproval(opts: {
  workspaceName: string;
  workspaceSlug: string;
  postId: string;
  caption: string;
  scheduledFor: string;
  accent?: string;
}) {
  const url = `${SITE}/portal/${opts.workspaceSlug}/posts/${opts.postId}`;
  const snippet = opts.caption.slice(0, 180) + (opts.caption.length > 180 ? '…' : '');
  return {
    subject: `[Vexel Media] New post needs your approval — ${opts.workspaceName}`,
    html: shell({
      preview: `A new post is waiting for your approval in ${opts.workspaceName}.`,
      workspaceName: opts.workspaceName,
      accent: opts.accent,
      ctaLabel: 'Review post →',
      ctaUrl: url,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">A post is ready for your approval.</p>
        <p style="margin:0 0 20px;color:rgba(250,250,250,0.75);">Scheduled for <strong style="color:#ffffff;">${escape(opts.scheduledFor)}</strong></p>
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px;font-size:14px;color:rgba(250,250,250,0.85);line-height:1.6;">${escape(snippet)}</div>
      `,
    }),
  };
}

export function tplPostApproved(opts: {
  workspaceName: string;
  workspaceSlug: string;
  postId: string;
  approverEmail: string;
}) {
  const url = `${SITE}/admin/workspaces/${opts.workspaceSlug}/posts/${opts.postId}/edit`;
  return {
    subject: `✓ ${opts.workspaceName} approved a post`,
    html: shell({
      preview: `${opts.approverEmail} approved a post in ${opts.workspaceName}.`,
      workspaceName: opts.workspaceName,
      ctaLabel: 'View post',
      ctaUrl: url,
      bodyHtml: `<p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">Post approved ✓</p>
        <p style="margin:0;color:rgba(250,250,250,0.75);">${escape(opts.approverEmail)} approved a post. It's ready to publish.</p>`,
    }),
  };
}

export function tplPostChangesRequested(opts: {
  workspaceName: string;
  workspaceSlug: string;
  postId: string;
  requesterEmail: string;
  message: string;
}) {
  const url = `${SITE}/admin/workspaces/${opts.workspaceSlug}/posts/${opts.postId}/edit`;
  return {
    subject: `✎ ${opts.workspaceName} requested changes on a post`,
    html: shell({
      preview: `${opts.requesterEmail} requested changes.`,
      workspaceName: opts.workspaceName,
      ctaLabel: 'Open post',
      ctaUrl: url,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">Changes requested</p>
        <p style="margin:0 0 20px;color:rgba(250,250,250,0.75);">${escape(opts.requesterEmail)} left this feedback:</p>
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px;font-size:14px;color:#fafafa;line-height:1.6;">${escape(opts.message)}</div>
      `,
    }),
  };
}

export function tplPostRejected(opts: {
  workspaceName: string;
  workspaceSlug: string;
  postId: string;
  rejectorEmail: string;
}) {
  const url = `${SITE}/admin/workspaces/${opts.workspaceSlug}/posts/${opts.postId}/edit`;
  return {
    subject: `✗ ${opts.workspaceName} rejected a post`,
    html: shell({
      preview: `${opts.rejectorEmail} rejected a post.`,
      workspaceName: opts.workspaceName,
      ctaLabel: 'Open post',
      ctaUrl: url,
      bodyHtml: `<p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">Post rejected</p>
        <p style="margin:0;color:rgba(250,250,250,0.75);">${escape(opts.rejectorEmail)} rejected a post. You may want to follow up.</p>`,
    }),
  };
}

export function tplRequestCreated(opts: {
  workspaceName: string;
  workspaceSlug: string;
  requestId: string;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'urgent';
  requesterEmail: string;
  dueDate: string | null;
}) {
  const url = `${SITE}/admin/workspaces/${opts.workspaceSlug}/requests/${opts.requestId}`;
  const isUrgent = opts.priority === 'urgent';
  return {
    subject: isUrgent
      ? `🔴 URGENT request from ${opts.workspaceName}: ${opts.title}`
      : `New request from ${opts.workspaceName}: ${opts.title}`,
    html: shell({
      preview: opts.description?.slice(0, 140) || '',
      workspaceName: opts.workspaceName,
      ctaLabel: 'View request',
      ctaUrl: url,
      bodyHtml: `
        <p style="margin:0 0 10px;font-size:18px;font-weight:600;color:#ffffff;">${isUrgent ? '🔴 ' : ''}${escape(opts.title)}</p>
        <p style="margin:0 0 18px;color:rgba(250,250,250,0.7);font-size:13px;">
          ${escape(opts.requesterEmail)} · ${opts.priority.toUpperCase()}${opts.dueDate ? ` · due ${escape(opts.dueDate)}` : ''}
        </p>
        ${opts.description ? `<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px;font-size:14px;line-height:1.6;">${escape(opts.description)}</div>` : ''}
      `,
    }),
  };
}

export function tplRequestStatusUpdate(opts: {
  workspaceName: string;
  workspaceSlug: string;
  requestId: string;
  title: string;
  status: 'new' | 'in_progress' | 'done';
  note?: string;
}) {
  const url = `${SITE}/portal/${opts.workspaceSlug}/requests`;
  const label = opts.status === 'in_progress' ? 'In Progress' : opts.status === 'done' ? 'Done' : 'New';
  return {
    subject: `[Vexel Media] Update on your request: ${opts.title}`,
    html: shell({
      preview: `Your request is now ${label}.`,
      workspaceName: opts.workspaceName,
      ctaLabel: 'Open portal',
      ctaUrl: url,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">Your request has been updated</p>
        <p style="margin:0 0 18px;color:rgba(250,250,250,0.8);"><strong>${escape(opts.title)}</strong> is now <strong>${label}</strong>.</p>
        ${opts.note ? `<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px;font-size:14px;line-height:1.6;">${escape(opts.note)}</div>` : ''}
      `,
    }),
  };
}

export function tplAssetUploaded(opts: {
  workspaceName: string;
  workspaceSlug: string;
  count: number;
}) {
  const url = `${SITE}/portal/${opts.workspaceSlug}/library`;
  return {
    subject: `[Vexel Media] ${opts.count} new file${opts.count === 1 ? '' : 's'} added to your library`,
    html: shell({
      preview: 'Fresh assets are ready for download.',
      workspaceName: opts.workspaceName,
      ctaLabel: 'Open library',
      ctaUrl: url,
      bodyHtml: `
        <p style="margin:0 0 14px;font-size:18px;font-weight:600;color:#ffffff;">New files in your library</p>
        <p style="margin:0;color:rgba(250,250,250,0.75);">We just added ${opts.count} new file${opts.count === 1 ? '' : 's'} to your asset library. Preview or download any time.</p>
      `,
    }),
  };
}
