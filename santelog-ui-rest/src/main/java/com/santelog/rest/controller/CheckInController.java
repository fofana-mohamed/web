package com.santelog.rest.controller;

import com.santelog.rest.api.CheckInsApi;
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
    public ResponseEntity<CheckIn> createCheckin(CheckInCreate checkInCreate) {
        // TODO: wire to service layer
        return ResponseEntity.created(URI.create("/api/v1/checkins/new")).build();
    }

    @Override
    public ResponseEntity<List<CheckIn>> getTodaysCheckins() {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<CheckIn> updateCheckinStatus(String id, CheckInStatusUpdate checkInStatusUpdate) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
