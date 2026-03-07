package com.santelog.data.repository;

import com.santelog.data.entity.ClinicalNoteEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClinicalNoteRepository extends JpaRepository<ClinicalNoteEntity, String> {
    List<ClinicalNoteEntity> findByDoctorId(String doctorId);
    List<ClinicalNoteEntity> findByPatientId(String patientId);
}
