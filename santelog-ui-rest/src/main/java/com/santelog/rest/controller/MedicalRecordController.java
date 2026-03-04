package com.santelog.rest.controller;

import com.santelog.rest.api.MedicalRecordsApi;
import com.santelog.rest.model.MedicalRecord;
import com.santelog.rest.model.RecordCategory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class MedicalRecordController implements MedicalRecordsApi {

    @Override
    public ResponseEntity<List<MedicalRecord>> getMedicalRecords(String patientId, RecordCategory category) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }
}
