export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return res.status(500).json({
      success: false,
      message: 'Contact service is not configured on the server. Please email giridharun72@gmail.com directly.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
    }
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const botcheck = typeof body?.botcheck === 'string' ? body.botcheck.trim() : '';

  // Silently accept honeypot submissions so automated bots do not retry
  if (botcheck) {
    return res.status(200).json({ success: true, message: 'Message received.' });
  }

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill out your name, email, and message.',
    });
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio Contact from ${name} (${email})`,
        from_name: name,
        email,
        message,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      return res.status(response.ok ? 400 : response.status).json({
        success: false,
        message: data.message || 'Unable to send right now. Please email giridharun72@gmail.com directly.',
      });
    }

    return res.status(200).json({
      success: true,
      message: data.message || 'Message sent successfully.',
    });
  } catch {
    return res.status(502).json({
      success: false,
      message: 'Upstream mail service error. Please email giridharun72@gmail.com directly.',
    });
  }
}
