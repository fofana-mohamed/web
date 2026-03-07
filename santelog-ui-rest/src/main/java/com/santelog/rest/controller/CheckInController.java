package com.santelog.rest.controller;

import com.santelog.rest.api.CheckInsApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.CheckIn;
import com.santelog.rest.model.CheckInCreate;
import com.santelog.rest.model.CheckInStatusUpdate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
public class CheckInController implements CheckInsApi {

    @Override
    public ResponseEntity<CheckIn> createCheckin(CheckInCreate create) {
        var ci = new CheckIn()
            .id("ci-" + System.currentTimeMillis())
            .appointmentId(create.getAppointmentId())
            .patientId(create.getPatientId())
            .status(create.getStatus())
            .arrivalTime(create.getArrivalTime())
            .checkInTime(create.getCheckInTime())
            .roomNumber(create.getRoomNumber())
            .notes(create.getNotes());
        SantelogData.checkins.add(ci);
        return ResponseEntity.created(URI.create("/api/v1/checkins/" + ci.getId())).body(ci);
    }

    @Override
    public ResponseEntity<List<CheckIn>> getTodaysCheckins() {
        return ResponseEntity.ok(SantelogData.checkins);
    }

    @Override
    public ResponseEntity<CheckIn> updateCheckinStatus(String id, CheckInStatusUpdate update) {
        return SantelogData.checkins.stream()
            .filter(ci -> ci.getId().equals(id))
            .findFirst()
            .map(ci -> {
                ci.setStatus(update.getStatus());
                if (update.getRoomNumber() != null) ci.setRoomNumber(update.getRoomNumber());
                if (update.getCheckInTime() != null) ci.setCheckInTime(update.getCheckInTime());
                if (update.getNotes() != null) ci.setNotes(update.getNotes());
                return ResponseEntity.ok(ci);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
