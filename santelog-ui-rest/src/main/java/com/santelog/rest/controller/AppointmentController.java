package com.santelog.rest.controller;

import com.santelog.rest.api.AppointmentsApi;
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

    @Override
    public ResponseEntity<Appointment> createAppointment(AppointmentCreate appointmentCreate) {
        // TODO: wire to service layer
        return ResponseEntity.created(URI.create("/api/v1/appointments/new")).build();
    }

    @Override
    public ResponseEntity<List<Appointment>> getAppointments(String patientId, String doctorId, LocalDate date) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<List<Appointment>> getTodaysAppointments() {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<Appointment> updateAppointmentStatus(String id, AppointmentStatusUpdate appointmentStatusUpdate) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
