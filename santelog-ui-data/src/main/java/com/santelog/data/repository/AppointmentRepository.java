package com.santelog.data.repository;

import com.santelog.data.entity.AppointmentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<AppointmentEntity, String> {
    List<AppointmentEntity> findByPatientId(String patientId);
    List<AppointmentEntity> findByDoctorId(String doctorId);
    List<AppointmentEntity> findByDate(String date);
}
