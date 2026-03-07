package com.santelog.rest.controller;

import com.santelog.rest.api.AppointmentsApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.Appointment;
import com.santelog.rest.model.AppointmentCreate;
import com.santelog.rest.model.AppointmentStatusUpdate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.time.LocalDate;
import java.util.List;

@RestController
public class AppointmentController implements AppointmentsApi {

    private static final LocalDate TODAY = LocalDate.of(2026, 3, 2);

    @Override
    public ResponseEntity<Appointment> createAppointment(AppointmentCreate create) {
        var apt = new Appointment()
            .id("apt-" + System.currentTimeMillis())
            .patientId(create.getPatientId())
            .doctorId(create.getDoctorId())
            .date(create.getDate())
            .time(create.getTime())
            .type(create.getType())
            .status(create.getStatus())
            .reason(create.getReason())
            .notes(create.getNotes())
            .location(create.getLocation());
        SantelogData.appointments.add(apt);
        return ResponseEntity.created(URI.create("/api/v1/appointments/" + apt.getId())).body(apt);
    }

    @Override
    public ResponseEntity<List<Appointment>> getAppointments(String patientId, String doctorId, LocalDate date) {
        var stream = SantelogData.appointments.stream();
        if (patientId != null) stream = stream.filter(a -> a.getPatientId().equals(patientId));
        if (doctorId != null) stream = stream.filter(a -> a.getDoctorId().equals(doctorId));
        if (date != null) stream = stream.filter(a -> a.getDate().equals(date));
        return ResponseEntity.ok(stream.toList());
    }

    @Override
    public ResponseEntity<List<Appointment>> getTodaysAppointments() {
        var todays = SantelogData.appointments.stream()
            .filter(a -> a.getDate().equals(TODAY))
            .toList();
        return ResponseEntity.ok(todays);
    }

    @Override
    public ResponseEntity<Appointment> updateAppointmentStatus(String id, AppointmentStatusUpdate update) {
        return SantelogData.appointments.stream()
            .filter(a -> a.getId().equals(id))
            .findFirst()
            .map(a -> {
                a.setStatus(update.getStatus());
                return ResponseEntity.ok(a);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
