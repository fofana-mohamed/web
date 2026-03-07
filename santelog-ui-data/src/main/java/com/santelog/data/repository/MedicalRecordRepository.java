package com.santelog.data.repository;

import com.santelog.data.entity.MedicalRecordEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecordEntity, String> {
    List<MedicalRecordEntity> findByPatientId(String patientId);
    List<MedicalRecordEntity> findByPatientIdAndCategory(String patientId, String category);
}
