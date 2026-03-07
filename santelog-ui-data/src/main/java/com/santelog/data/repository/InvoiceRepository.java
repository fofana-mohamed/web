package com.santelog.data.repository;

import com.santelog.data.entity.InvoiceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InvoiceRepository extends JpaRepository<InvoiceEntity, String> {
    List<InvoiceEntity> findByPatientId(String patientId);
    List<InvoiceEntity> findByPatientIdAndStatusIn(String patientId, List<String> statuses);
}
