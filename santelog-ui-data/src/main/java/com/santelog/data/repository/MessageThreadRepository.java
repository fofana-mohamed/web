package com.santelog.data.repository;

import com.santelog.data.entity.MessageThreadEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageThreadRepository extends JpaRepository<MessageThreadEntity, String> {

    @Query("SELECT t FROM MessageThreadEntity t JOIN t.participantIds p WHERE p = :userId")
    List<MessageThreadEntity> findByParticipantId(String userId);
}
