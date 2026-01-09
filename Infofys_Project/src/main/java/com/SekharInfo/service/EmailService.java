package com.SekharInfo.service;

import jakarta.mail.*;
import jakarta.mail.internet.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.Properties;

@Service
public class EmailService {

    @Value("${mail.from.email}")
    private String fromEmail;

    @Value("${mail.app.password}")
    private String appPassword;

    @Value("${mail.smtp.host}")
    private String host;

    @Value("${mail.smtp.port}")
    private String port;

    private Session createSession() {
        Properties props = new Properties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.host", host);
        props.put("mail.smtp.port", port);

        return Session.getInstance(props, new Authenticator() {
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(fromEmail, appPassword);
            }
        });
    }

    private String fillEventDetails(
            String html,
            String eventName,
            String eventDate,
            String eventLocation
    ) {
        return html
                .replace("{{EVENT_NAME}}", eventName != null ? eventName : "")
                .replace("{{EVENT_DATE}}", eventDate != null ? eventDate : "")
                .replace("{{EVENT_LOCATION}}", eventLocation != null ? eventLocation : "");
    }


    public void sendReminderEmail(
            String to,
            String subject,
            String templateFile,
            String eventName,
            String eventDate,
            String eventLocation
    ) {
        try {
            String html = loadTemplate(templateFile);
            html = fillEventDetails(html, eventName, eventDate, eventLocation);
            sendEmail(to, subject, html);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    private void sendEmail(String to, String subject, String html) throws Exception {
        Message message = new MimeMessage(createSession());
        message.setFrom(new InternetAddress(fromEmail, "VolunteerHub"));
        message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(to));
        message.setSubject(subject);
        message.setContent(html, "text/html; charset=UTF-8");
        Transport.send(message);
    }

    private String loadTemplate(String file) throws Exception {
        ClassPathResource resource = new ClassPathResource("email/" + file);
        return new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    }

    // ================= EVENT DELETED =================
    public void sendEventDeletedEmail(String to, String eventName) {
        try {
            String html = loadTemplate("event-deleted.html")
                    .replace("{{EVENT_NAME}}", eventName);

            sendEmail(to, "Event Cancelled", html);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ================= REGISTERED =================
    public void sendVolunteerRegisteredEmail(String organizer, String volunteer, String event) {
        try {
            String html = loadTemplate("volunteer-registered.html")
                    .replace("{{VOLUNTEER_EMAIL}}", volunteer)
                    .replace("{{EVENT_NAME}}", event);

            sendEmail(organizer, "New Volunteer Registered", html);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ================= UNREGISTERED =================
    public void sendVolunteerUnregisteredEmail(String organizer, String volunteer, String event) {
        try {
            String html = loadTemplate("volunteer-unregistered.html")
                    .replace("{{VOLUNTEER_EMAIL}}", volunteer)
                    .replace("{{EVENT_NAME}}", event);

            sendEmail(organizer, "Volunteer Unregistered", html);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ================= VOLUNTEER CONFIRM REGISTER =================
    public void sendVolunteerRegisterSuccessEmail(
            String volunteerEmail,
            String eventName,
            String eventDate,
            String eventLocation
    ) {
        try {
            String html = loadTemplate("volunteer-register-success.html");
            html = fillEventDetails(html, eventName, eventDate, eventLocation);

            sendEmail(
                    volunteerEmail,
                    "You are registered successfully",
                    html
            );
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    // ================= VOLUNTEER CONFIRM UNREGISTER =================
    public void sendVolunteerUnregisterSuccessEmail(
            String volunteerEmail,
            String eventName
    ) {
        try {
            String html = loadTemplate("volunteer-unregister-success.html")
                    .replace("{{EVENT_NAME}}", eventName);

            sendEmail(
                    volunteerEmail,
                    "You have withdrawn from the event",
                    html
            );
        } catch (Exception e) {
            e.printStackTrace();
        }
    }



    // ================= ORGANIZER EVENT DELETE CONFIRM =================
    public void sendOrganizerEventDeletedEmail(
            String organizerEmail,
            String eventName
    ) {
        try {
            String html = loadTemplate("event-deleted-organizer.html")
                    .replace("{{EVENT_NAME}}", eventName);

            sendEmail(
                    organizerEmail,
                    "Your event has been cancelled",
                    html
            );
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void sendReminderEmail(
            String to,
            String subject,
            String templateFile,
            String eventName
    ) {
        try {
            String html = loadTemplate(templateFile)
                    .replace("{{EVENT_NAME}}", eventName);

            sendEmail(to, subject, html);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

}
