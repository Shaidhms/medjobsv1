import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// From email - must be verified in Resend or use onboarding@resend.dev for testing
const FROM_EMAIL = process.env.FROM_EMAIL || 'MedJobs <onboarding@resend.dev>';

export async function sendOTPEmail(to: string, otp: string, name?: string) {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [to],
            subject: 'Verify your MedJobs account',
            html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background-color: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #2563eb; margin: 0; font-size: 28px;">Med<span style="color: #1f2937;">Jobs</span></h1>
                <p style="color: #6b7280; margin-top: 5px;">Building Careers in Healthcare</p>
              </div>
              
              <h2 style="color: #1f2937; margin-bottom: 20px;">Verify Your Email</h2>
              
              <p style="color: #4b5563; line-height: 1.6;">
                Hi${name ? ` ${name}` : ''},<br><br>
                Thank you for registering with MedJobs! Please use the verification code below to complete your registration:
              </p>
              
              <div style="background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); border-radius: 8px; padding: 25px; text-align: center; margin: 30px 0;">
                <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: white;">${otp}</span>
              </div>
              
              <p style="color: #4b5563; line-height: 1.6;">
                This code will expire in <strong>10 minutes</strong>.
              </p>
              
              <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
                If you didn't create an account with MedJobs, you can safely ignore this email.
              </p>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
              
              <p style="color: #9ca3af; font-size: 12px; text-align: center;">
                © ${new Date().getFullYear()} MedJobs. All rights reserved.<br>
                India's Premier Healthcare Job Marketplace
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
        });

        if (error) {
            console.error('Resend error:', error);
            return { success: false, error: error.message };
        }

        console.log('Email sent successfully:', data?.id);
        return { success: true, id: data?.id };
    } catch (error) {
        console.error('Email sending failed:', error);
        return { success: false, error: 'Failed to send email' };
    }
}

export async function sendWelcomeEmail(to: string, name: string) {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [to],
            subject: 'Welcome to MedJobs! 🎉',
            html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
        </head>
        <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background-color: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #2563eb; margin: 0; font-size: 28px;">Med<span style="color: #1f2937;">Jobs</span></h1>
              </div>
              
              <h2 style="color: #1f2937;">Welcome, ${name}! 🎉</h2>
              
              <p style="color: #4b5563; line-height: 1.6;">
                Your account has been successfully verified. You're now part of India's premier healthcare job marketplace!
              </p>
              
              <div style="background-color: #f0fdf4; border-left: 4px solid #22c55e; padding: 15px; margin: 20px 0;">
                <p style="color: #166534; margin: 0;"><strong>What's next?</strong></p>
                <ul style="color: #166534; margin: 10px 0 0 0; padding-left: 20px;">
                  <li>Complete your profile</li>
                  <li>Upload your resume</li>
                  <li>Browse latest job opportunities</li>
                </ul>
              </div>
              
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/jobseeker" 
                 style="display: inline-block; background: #2563eb; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-top: 20px;">
                Go to Dashboard
              </a>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
              
              <p style="color: #9ca3af; font-size: 12px; text-align: center;">
                © ${new Date().getFullYear()} MedJobs. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
        });

        if (error) {
            console.error('Welcome email error:', error);
            return { success: false, error: error.message };
        }

        return { success: true, id: data?.id };
    } catch (error) {
        console.error('Welcome email failed:', error);
        return { success: false, error: 'Failed to send email' };
    }
}

export async function sendPasswordResetEmail(to: string, resetLink: string, name?: string) {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [to],
            subject: 'Reset your MedJobs password',
            html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f5;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background-color: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #2563eb; margin: 0; font-size: 28px;">Med<span style="color: #1f2937;">Jobs</span></h1>
                <p style="color: #6b7280; margin-top: 5px;">Building Careers in Healthcare</p>
              </div>

              <h2 style="color: #1f2937; margin-bottom: 20px;">Reset Your Password</h2>

              <p style="color: #4b5563; line-height: 1.6;">
                Hi${name ? ` ${name}` : ''},<br><br>
                We received a request to reset your password. Click the button below to set a new password:
              </p>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${resetLink}"
                   style="display: inline-block; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; padding: 14px 40px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px;">
                  Reset Password
                </a>
              </div>

              <p style="color: #4b5563; line-height: 1.6;">
                This link will expire in <strong>1 hour</strong>.
              </p>

              <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
                If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
              </p>

              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">

              <p style="color: #9ca3af; font-size: 12px; text-align: center;">
                &copy; ${new Date().getFullYear()} MedJobs. All rights reserved.<br>
                India's Premier Healthcare Job Marketplace
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
        });

        if (error) {
            console.error('Reset email error:', error);
            return { success: false, error: error.message };
        }

        return { success: true, id: data?.id };
    } catch (error) {
        console.error('Reset email failed:', error);
        return { success: false, error: 'Failed to send email' };
    }
}
