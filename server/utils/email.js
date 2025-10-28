const nodemailer = require('nodemailer');
const EmailTemplate = require('../models/EmailTemplate');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send survey email
const sendSurveyEmail = async (email, name, token, templateId) => {
  try {
    let template;
    
    if (templateId) {
      template = await EmailTemplate.findById(templateId);
    } else {
      // Use default template
      template = {
        subject: 'Survey Invitation',
        body: `
          <h2>Survey Invitation</h2>
          <p>Hello ${name},</p>
          <p>You have been invited to participate in a survey.</p>
          <p>Click the button below to start the survey:</p>
          <a href="${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/survey?token=${token}" 
             style="display: inline-block; padding: 12px 24px; background-color: #0070f3; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            Take Survey
          </a>
          <p>Or copy and paste this link in your browser:</p>
          <p>${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/survey?token=${token}</p>
          <p>Thank you for your participation!</p>
        `,
      };
    }

    if (template.active === false) {
      // Use default if template is inactive
      template = {
        subject: 'Survey Invitation',
        body: `
          <h2>Survey Invitation</h2>
          <p>Hello ${name},</p>
          <p>You have been invited to participate in a survey.</p>
          <p>Click the button below to start the survey:</p>
          <a href="${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/survey?token=${token}" 
             style="display: inline-block; padding: 12px 24px; background-color: #0070f3; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">
            Take Survey
          </a>
          <p>Or copy and paste this link in your browser:</p>
          <p>${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/survey?token=${token}</p>
          <p>Thank you for your participation!</p>
        `,
      };
    }

    // Replace variables in template body
    let body = template.body;
    body = body.replace(/\{\{name\}\}/g, name);
    body = body.replace(/\{\{token\}\}/g, token);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: template.subject,
      html: body,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ', info.messageId);
    return info;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

module.exports = { sendSurveyEmail, transporter };

