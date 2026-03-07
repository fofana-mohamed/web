package com.santelog.data.repository;

import com.santelog.data.entity.PatientEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<PatientEntity, String> {
    Optional<PatientEntity> findByUserId(String userId);
}
