function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/send-email') {
      if (request.method !== 'POST') return json({ success: false, error: 'Method not allowed' }, 405);
      if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL) return json({ success: false, error: 'Contact delivery is not configured.' }, 503);
      try {
        const payload = await request.json();
        const senderName = typeof payload.senderName === 'string' ? payload.senderName.trim() : '';
        const senderMessage = typeof payload.senderMessage === 'string' ? payload.senderMessage.trim() : '';
        const rawEmail = typeof payload.senderEmail === 'string' ? payload.senderEmail.trim() : '';
        const senderEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : '';
        if (!senderName || !senderMessage) return json({ success: false, error: 'Name and message are required.' }, 400);
        const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character]);
        const safeName = escapeHtml(senderName);
        const safeMessage = escapeHtml(senderMessage);
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [env.CONTACT_EMAIL],
            reply_to: senderEmail || undefined,
            subject: `[Portfolio inquiry] ${senderName}`,
            text: `Name: ${senderName}\nEmail: ${senderEmail || 'Not provided'}\n\nMessage:\n${senderMessage}`,
            html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${escapeHtml(senderEmail || 'Not provided')}</p><p><strong>Message:</strong></p><p>${safeMessage.replace(/\n/g, '<br>')}</p>`
          })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) return json({ success: false, error: result.message || 'Email delivery failed.' }, 502);
        return json({ success: true });
      } catch {
        return json({ success: false, error: 'Invalid request or email delivery failed.' }, 400);
      }
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  }
};
