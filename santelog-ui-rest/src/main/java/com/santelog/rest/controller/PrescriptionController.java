package com.santelog.rest.controller;

import com.santelog.rest.api.PrescriptionsApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.Prescription;
import com.santelog.rest.model.PrescriptionStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PrescriptionController implements PrescriptionsApi {

    @Override
    public ResponseEntity<List<Prescription>> getPrescriptionsByPatient(String patientId) {
        var rxs = SantelogData.prescriptions.stream()
            .filter(rx -> rx.getPatientId().equals(patientId))
            .toList();
        return ResponseEntity.ok(rxs);
    }

    @Override
    public ResponseEntity<Prescription> requestRefill(String id) {
        return SantelogData.prescriptions.stream()
            .filter(rx -> rx.getId().equals(id))
            .findFirst()
            .map(rx -> {
                rx.setStatus(PrescriptionStatus.REFILL_REQUESTED);
                return ResponseEntity.ok(rx);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<Prescription> approveRefill(String id) {
        return SantelogData.prescriptions.stream()
            .filter(rx -> rx.getId().equals(id))
            .findFirst()
            .map(rx -> {
                rx.setStatus(PrescriptionStatus.REFILL_APPROVED);
                rx.setRefillsRemaining(Math.max(0, rx.getRefillsRemaining() - 1));
                return ResponseEntity.ok(rx);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
