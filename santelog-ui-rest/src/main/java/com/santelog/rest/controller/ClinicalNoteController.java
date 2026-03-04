package com.santelog.rest.controller;

import com.santelog.rest.api.ClinicalNotesApi;
import com.santelog.rest.model.ClinicalNote;
import com.santelog.rest.model.ClinicalNoteCreate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
public class ClinicalNoteController implements ClinicalNotesApi {

    @Override
    public ResponseEntity<ClinicalNote> createClinicalNote(ClinicalNoteCreate clinicalNoteCreate) {
        // TODO: wire to service layer
        return ResponseEntity.created(URI.create("/api/v1/clinical-notes/new")).build();
    }

    @Override
    public ResponseEntity<List<ClinicalNote>> getClinicalNotes(String doctorId, String patientId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<ClinicalNote> signClinicalNote(String id) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
