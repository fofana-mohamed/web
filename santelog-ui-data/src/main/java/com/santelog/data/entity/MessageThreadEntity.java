package com.santelog.data.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "message_threads")
public class MessageThreadEntity {

    @Id
    private String id;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "thread_participants", joinColumns = @JoinColumn(name = "thread_id"))
    @Column(name = "participant_id")
    private List<String> participantIds;

    private String subject;

    @Column(length = 1000)
    private String lastMessage;

    private String lastMessageTime;
    private int unreadCount;

    public MessageThreadEntity() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public List<String> getParticipantIds() { return participantIds; }
    public void setParticipantIds(List<String> participantIds) { this.participantIds = participantIds; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getLastMessage() { return lastMessage; }
    public void setLastMessage(String lastMessage) { this.lastMessage = lastMessage; }
    public String getLastMessageTime() { return lastMessageTime; }
    public void setLastMessageTime(String lastMessageTime) { this.lastMessageTime = lastMessageTime; }
    public int getUnreadCount() { return unreadCount; }
    public void setUnreadCount(int unreadCount) { this.unreadCount = unreadCount; }
}
