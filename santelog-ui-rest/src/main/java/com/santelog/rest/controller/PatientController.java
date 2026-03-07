package com.santelog.rest.controller;

import com.santelog.rest.api.PatientsApi;
import com.santelog.rest.data.SantelogData;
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
        return ResponseEntity.ok(SantelogData.patients);
    }

    @Override
    public ResponseEntity<Patient> getPatientById(String id) {
        return SantelogData.patients.stream()
            .filter(p -> p.getId().equals(id))
            .findFirst()
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<Patient> getPatientByUserId(String userId) {
        return SantelogData.patients.stream()
            .filter(p -> p.getUserId().equals(userId))
            .findFirst()
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<Patient> registerPatient(PatientRegistration reg) {
        var patient = new Patient()
            .id("pat-" + System.currentTimeMillis())
            .userId(reg.getUserId())
            .firstName(reg.getFirstName())
            .lastName(reg.getLastName())
            .dateOfBirth(reg.getDateOfBirth())
            .gender(reg.getGender())
            .phone(reg.getPhone())
            .email(reg.getEmail())
            .address(reg.getAddress())
            .emergencyContact(reg.getEmergencyContact())
            .insurance(reg.getInsurance())
            .primaryDoctorId(reg.getPrimaryDoctorId())
            .bloodType(reg.getBloodType())
            .allergies(reg.getAllergies())
            .conditions(reg.getConditions())
            .registeredDate(reg.getRegisteredDate());
        SantelogData.patients.add(patient);
        return ResponseEntity.created(URI.create("/api/v1/patients/" + patient.getId())).body(patient);
    }

    @Override
    public ResponseEntity<List<Patient>> searchPatients(String query) {
        var q = query.toLowerCase();
        var results = SantelogData.patients.stream()
            .filter(p ->
                p.getFirstName().toLowerCase().contains(q) ||
                p.getLastName().toLowerCase().contains(q) ||
                p.getEmail().toLowerCase().contains(q) ||
                p.getPhone().contains(q))
            .toList();
        return ResponseEntity.ok(results);
    }

    @Override
    public ResponseEntity<Patient> updatePatient(String id, PatientUpdate update) {
        return SantelogData.patients.stream()
            .filter(p -> p.getId().equals(id))
            .findFirst()
            .map(p -> {
                if (update.getFirstName() != null) p.setFirstName(update.getFirstName());
                if (update.getLastName() != null) p.setLastName(update.getLastName());
                if (update.getPhone() != null) p.setPhone(update.getPhone());
                if (update.getEmail() != null) p.setEmail(update.getEmail());
                if (update.getAddress() != null) p.setAddress(update.getAddress());
                if (update.getEmergencyContact() != null) p.setEmergencyContact(update.getEmergencyContact());
                if (update.getInsurance() != null) p.setInsurance(update.getInsurance());
                if (update.getPrimaryDoctorId() != null) p.setPrimaryDoctorId(update.getPrimaryDoctorId());
                if (update.getBloodType() != null) p.setBloodType(update.getBloodType());
                if (update.getAllergies() != null) p.setAllergies(update.getAllergies());
                if (update.getConditions() != null) p.setConditions(update.getConditions());
                return ResponseEntity.ok(p);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
