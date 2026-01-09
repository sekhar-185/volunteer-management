package com.SekharInfo.service;

import com.SekharInfo.model.Event;
import com.SekharInfo.model.Registration;
import com.SekharInfo.repository.EventRepository;
import com.SekharInfo.repository.RegistrationRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReminderService {

    private final EventRepository eventRepo;
    private final RegistrationRepository regRepo;
    private final NotificationService notificationService;
    private final EmailService emailService;

    public ReminderService(
            EventRepository eventRepo,
            RegistrationRepository regRepo,
            NotificationService notificationService,
            EmailService emailService
    ) {
        this.eventRepo = eventRepo;
        this.regRepo = regRepo;
        this.notificationService = notificationService;
        this.emailService = emailService;
    }

    // 🔁 Runs every day at 9 AM @Scheduled(cron = "0 0 9 * * *") // Every day at 9:00 AM
    @Scheduled(cron = "0 */1 * * * *")

    public void sendReminders() {

        LocalDate today = LocalDate.now();
        List<Event> events = eventRepo.findAll();

        for (Event event : events) {

            String eventDate = event.getEventStartDate().toString();
            String eventLocation = event.getCity() + ", " + event.getAddress();


            if (event.getEventStartDate().isBefore(today)) continue;

            long daysLeft =
                    today.until(event.getEventStartDate()).getDays();

            List<Registration> regs =
                    regRepo.findByEventIdAndStatus(
                            event.getEventId(),
                            "REGISTERED"
                    );

            for (Registration reg : regs) {

                String volunteer = reg.getVolunteerId();

                if (daysLeft == 3 && !Boolean.TRUE.equals(reg.getReminder3dSent())) {

                    notify(volunteer, event, "Event in 3 days");
                    emailService.sendReminderEmail(
                            volunteer,
                            "Event Reminder (3 Days)",
                            "reminder-3days.html",
                            event.getEventName(),
                            eventDate,
                            eventLocation
                    );


                    reg.setReminder3dSent(true);
                    regRepo.save(reg);
                }

                if (daysLeft == 1 && !Boolean.TRUE.equals(reg.getReminder1dSent())) {

                    notify(volunteer, event, "Event tomorrow");
                    emailService.sendReminderEmail(
                            volunteer,
                            "Event Reminder (Tomorrow)",
                            "reminder-1day.html",
                            event.getEventName(),
                            eventDate,
                            eventLocation
                    );


                    reg.setReminder1dSent(true);
                    regRepo.save(reg);
                }

                if (daysLeft == 0 && !Boolean.TRUE.equals(reg.getReminderDaySent())) {

                    notify(volunteer, event, "Event today");
                    emailService.sendReminderEmail(
                            volunteer,
                            "Event Today",
                            "reminder-today.html",
                            event.getEventName(),
                            eventDate,
                            eventLocation
                    );


                    reg.setReminderDaySent(true);
                    regRepo.save(reg);
                }
            }
        }
    }

    private void notify(String email, Event event, String text) {
        notificationService.notifyUser(
                email,
                text + ": " + event.getEventName(),
                "EVENT_REMINDER"
        );
    }
}
