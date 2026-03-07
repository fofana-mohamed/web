package com.santelog.rest.controller;

import com.santelog.rest.api.MedicalRecordsApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.MedicalRecord;
import com.santelog.rest.model.RecordCategory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class MedicalRecordController implements MedicalRecordsApi {

    @Override
    public ResponseEntity<List<MedicalRecord>> getMedicalRecords(String patientId, RecordCategory category) {
        var stream = SantelogData.medicalRecords.stream()
            .filter(r -> r.getPatientId().equals(patientId));
        if (category != null) {
            stream = stream.filter(r -> r.getCategory() == category);
        }
        return ResponseEntity.ok(stream.toList());
    }
}
