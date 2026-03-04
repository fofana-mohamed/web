package com.santelog.rest.controller;

import com.santelog.rest.api.PrescriptionsApi;
import com.santelog.rest.model.Prescription;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PrescriptionController implements PrescriptionsApi {

    @Override
    public ResponseEntity<Prescription> approveRefill(String id) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<List<Prescription>> getPrescriptionsByPatient(String patientId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<Prescription> requestRefill(String id) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
