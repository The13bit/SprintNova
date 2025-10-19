import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';

/**
 * Initialize Supabase client for API route
 */
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

/**
 * Initialize email transporter
 */
const initializeTransporter = () => {
      
  return nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    type: "OAuth2",
    user: process.env.NEXT_PUBLIC_FROM_EMAIL,
    refreshToken: process.env.NEXT_PUBLIC_REFRESH_TOKEN,
    accessToken: process.env.NEXT_PUBLIC_ACCESS_TOKEN,
  },
});
};

/**
 * Fetch recipients based on filters
 */
const fetchRecipients = async (filters) => {
  try {
    let query = supabase
      .from('recipients')
      .select('id, name, email, year, branch_id');

    if (filters.branch_id) {
      query = query.eq('branch_id', filters.branch_id);
    }

    if (filters.year) {
      query = query.eq('year', filters.year);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching recipients:', error);
    return [];
  }
};

/**
 * POST /api/send-emails
 * Send emails to recipients
 */
export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { subject, body, fromName, fromEmail, filters, recipientIds } = req.body;

    // Validate required fields
    if (!subject || !body || !fromEmail) {
      return res.status(400).json({
        error: 'Missing required fields: subject, body, fromEmail',
      });
    }

    // Fetch recipients
    let recipients = [];
    if (recipientIds && recipientIds.length > 0) {
      // Send to specific recipients
      const { data, error } = await supabase
        .from('recipients')
        .select('id, name, email')
        .in('id', recipientIds);

      if (error) throw error;
      recipients = data || [];
    } else if (filters) {
      // Send to filtered recipients
      recipients = await fetchRecipients(filters);
    } else {
      return res.status(400).json({
        error: 'No recipients specified. Provide either recipientIds or filters.',
      });
    }

    if (recipients.length === 0) {
      return res.status(400).json({ error: 'No recipients found matching the criteria' });
    }

    // Initialize transporter
    const transporter = initializeTransporter();

    // Verify connection
    await transporter.verify();

    // Send emails
    let successCount = 0;
    let failureCount = 0;
    const errors = [];

    for (const recipient of recipients) {
      try {
        const mailOptions = {
          from: `${fromName} <${fromEmail}>`,
          to: recipient.email,
          subject,
          html: body
            .replace(/\{name\}/g, recipient.name)
            .replace(/\{email\}/g, recipient.email),
          text: body
            .replace(/\{name\}/g, recipient.name)
            .replace(/\{email\}/g, recipient.email),
        };

        await transporter.sendMail(mailOptions);
        successCount += 1;
      } catch (error) {
        failureCount += 1;
        errors.push({
          email: recipient.email,
          error: error.message,
        });
        console.error(`Failed to send email to ${recipient.email}:`, error);
      }
    }

    // Close transporter
    transporter.close();

    return res.status(200).json({
      success: true,
      successCount,
      failureCount,
      totalAttempted: recipients.length,
      errors: errors.length > 0 ? errors : null,
    });
  } catch (error) {
    console.error('Error in send-emails handler:', error);
    return res.status(500).json({
      error: 'Internal server error',
      message: error.message,
    });
  }
}
