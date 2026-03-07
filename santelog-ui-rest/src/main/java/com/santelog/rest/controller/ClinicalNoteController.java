package com.santelog.rest.controller;

import com.santelog.rest.api.ClinicalNotesApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.ClinicalNote;
import com.santelog.rest.model.ClinicalNoteCreate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
public class ClinicalNoteController implements ClinicalNotesApi {

    @Override
    public ResponseEntity<ClinicalNote> createClinicalNote(ClinicalNoteCreate create) {
        var note = new ClinicalNote()
            .id("cn-" + System.currentTimeMillis())
            .patientId(create.getPatientId())
            .doctorId(create.getDoctorId())
            .appointmentId(create.getAppointmentId())
            .date(create.getDate())
            .type(create.getType())
            .title(create.getTitle())
            .content(create.getContent())
            .signed(create.getSigned());
        SantelogData.clinicalNotes.add(note);
        return ResponseEntity.created(URI.create("/api/v1/clinical-notes/" + note.getId())).body(note);
    }

    @Override
    public ResponseEntity<List<ClinicalNote>> getClinicalNotes(String doctorId, String patientId) {
        var stream = SantelogData.clinicalNotes.stream();
        if (doctorId != null) stream = stream.filter(n -> n.getDoctorId().equals(doctorId));
        if (patientId != null) stream = stream.filter(n -> n.getPatientId().equals(patientId));
        return ResponseEntity.ok(stream.toList());
    }

    @Override
    public ResponseEntity<ClinicalNote> signClinicalNote(String id) {
        return SantelogData.clinicalNotes.stream()
            .filter(n -> n.getId().equals(id))
            .findFirst()
            .map(n -> {
                n.setSigned(true);
                return ResponseEntity.ok(n);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
