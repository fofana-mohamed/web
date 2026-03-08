package com.santelog.rest.controller;

import com.santelog.rest.api.CalendarApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

@RestController
public class CalendarEntryController implements CalendarApi {

    @Override
    public ResponseEntity<List<CalendarEntry>> getCalendarEntries(String providerId, LocalDate startDate, LocalDate endDate) {
        // Merge explicit calendar entries with appointment-derived entries
        var allEntries = new ArrayList<>(SantelogData.calendarEntries);
        for (var apt : SantelogData.appointments) {
            boolean alreadyLinked = SantelogData.calendarEntries.stream()
                .anyMatch(e -> apt.getId().equals(e.getAppointmentId()));
            if (!alreadyLinked) {
                allEntries.add(new CalendarEntry()
                    .id("cal-apt-" + apt.getId())
                    .providerId(apt.getDoctorId())
                    .date(apt.getDate())
                    .startTime(apt.getTime().getStart())
                    .endTime(apt.getTime().getEnd())
                    .entryType(CalendarEntryType.APPOINTMENT)
                    .title(apt.getType() + " - " + apt.getReason())
                    .appointmentId(apt.getId()));
            }
        }

        Stream<CalendarEntry> stream = allEntries.stream();
        if (providerId != null) stream = stream.filter(e -> e.getProviderId().equals(providerId));
        if (startDate != null) stream = stream.filter(e -> !e.getDate().isBefore(startDate));
        if (endDate != null) stream = stream.filter(e -> !e.getDate().isAfter(endDate));
        return ResponseEntity.ok(stream.toList());
    }

    @Override
    public ResponseEntity<CalendarEntry> createCalendarEntry(CalendarEntryCreate create) {
        var entry = new CalendarEntry()
            .id("cal-" + System.currentTimeMillis())
            .providerId(create.getProviderId())
            .date(create.getDate())
            .startTime(create.getStartTime())
            .endTime(create.getEndTime())
            .entryType(create.getEntryType())
            .title(create.getTitle())
            .description(create.getDescription())
            .appointmentId(create.getAppointmentId());
        SantelogData.calendarEntries.add(entry);
        return ResponseEntity.created(URI.create("/api/v1/calendar/entries/" + entry.getId())).body(entry);
    }

    @Override
    public ResponseEntity<Void> deleteCalendarEntry(String id) {
        boolean removed = SantelogData.calendarEntries.removeIf(e -> e.getId().equals(id) && e.getEntryType() != CalendarEntryType.APPOINTMENT);
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<List<ProviderAvailability>> getProviderAvailability(LocalDate date) {
        var doctors = SantelogData.users.stream()
            .filter(u -> u.getRole() == Role.DOCTOR)
            .toList();

        var result = new ArrayList<ProviderAvailability>();
        for (var doc : doctors) {
            // Collect busy slots from calendar entries
            var busySlots = new ArrayList<TimeSlot>();
            SantelogData.calendarEntries.stream()
                .filter(e -> e.getProviderId().equals(doc.getId()) && e.getDate().equals(date))
                .forEach(e -> busySlots.add(new TimeSlot().start(e.getStartTime()).end(e.getEndTime())));
            // Also include appointments not yet in calendarEntries
            SantelogData.appointments.stream()
                .filter(a -> a.getDoctorId().equals(doc.getId()) && a.getDate().equals(date)
                    && a.getStatus() != AppointmentStatus.CANCELLED && a.getStatus() != AppointmentStatus.NO_SHOW)
                .forEach(a -> busySlots.add(new TimeSlot().start(a.getTime().getStart()).end(a.getTime().getEnd())));

            result.add(new ProviderAvailability()
                .providerId(doc.getId())
                .providerName("Dr. " + doc.getFirstName() + " " + doc.getLastName())
                .specialty(doc.getSpecialty())
                .date(date)
                .busySlots(busySlots));
        }
        return ResponseEntity.ok(result);
    }
}
