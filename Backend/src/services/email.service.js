import transporter from '../config/mail.config.js';
import { welcomeEmail } from '../templates/welcomeEmail.js';

export async function verifyEmailConnection(){
    try{
       await transporter.verify();
       console.log("Email server connected successfully!");
       return true;
    }
    catch(error){
       console.error("Email connection failed:", error.message);
    return false;
    }
}

export async function sendWelcomeEmail(user) {
    try {
        if (!user || !user.email) {
            throw new Error("User email is required to send welcome email");
        }

        const html = welcomeEmail(user.fullname);

        const info = await transporter.sendMail({
            from: `"SNITCH" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: "Welcome to SNITCH — Your Style Journey Starts Here",
            html,
        });

        console.log("Welcome email sent successfully:", info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error("Failed to send welcome email:", error.message);
        return { success: false, error: error.message };
    }
}