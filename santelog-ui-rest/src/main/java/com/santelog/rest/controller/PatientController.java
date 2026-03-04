package com.santelog.rest.controller;

import com.santelog.rest.api.PatientsApi;
import com.santelog.rest.model.Patient;
import com.santelog.rest.model.PatientRegistration;
import com.santelog.rest.model.PatientUpdate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
public class PatientController implements PatientsApi {

    @Override
    public ResponseEntity<List<Patient>> getAllPatients() {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<Patient> getPatientById(String id) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<Patient> getPatientByUserId(String userId) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<Patient> registerPatient(PatientRegistration patientRegistration) {
        // TODO: wire to service layer
        return ResponseEntity.created(URI.create("/api/v1/patients/new")).build();
    }

    @Override
    public ResponseEntity<List<Patient>> searchPatients(String query) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<Patient> updatePatient(String id, PatientUpdate patientUpdate) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
