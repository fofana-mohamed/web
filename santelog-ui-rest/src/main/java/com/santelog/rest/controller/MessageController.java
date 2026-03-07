package com.santelog.rest.controller;

import com.santelog.rest.api.MessagesApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.GetUnreadCount200Response;
import com.santelog.rest.model.Message;
import com.santelog.rest.model.MessageCreate;
import com.santelog.rest.model.MessageStatus;
import com.santelog.rest.model.MessageThread;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.Comparator;
import java.util.List;

@RestController
public class MessageController implements MessagesApi {

    @Override
    public ResponseEntity<List<Message>> getMessagesByThread(String threadId) {
        var msgs = SantelogData.messages.stream()
            .filter(m -> m.getThreadId().equals(threadId))
            .sorted(Comparator.comparing(Message::getTimestamp))
            .toList();
        return ResponseEntity.ok(msgs);
    }

    @Override
    public ResponseEntity<List<MessageThread>> getThreadsForUser(String userId) {
        var threads = SantelogData.messageThreads.stream()
            .filter(t -> t.getParticipantIds().contains(userId))
            .toList();
        return ResponseEntity.ok(threads);
    }

    @Override
    public ResponseEntity<GetUnreadCount200Response> getUnreadCount(String userId) {
        int count = SantelogData.messageThreads.stream()
            .filter(t -> t.getParticipantIds().contains(userId))
            .mapToInt(MessageThread::getUnreadCount)
            .sum();
        return ResponseEntity.ok(new GetUnreadCount200Response().count(count));
    }

    @Override
    public ResponseEntity<Message> sendMessage(MessageCreate create) {
        var msg = new Message()
            .id("msg-" + System.currentTimeMillis())
            .threadId(create.getThreadId())
            .senderId(create.getSenderId())
            .receiverId(create.getReceiverId())
            .content(create.getContent())
            .timestamp(create.getTimestamp())
            .status(MessageStatus.SENT);
        SantelogData.messages.add(msg);

        SantelogData.messageThreads.stream()
            .filter(t -> t.getId().equals(create.getThreadId()))
            .findFirst()
            .ifPresent(t -> {
                t.setLastMessage(create.getContent());
                t.setLastMessageTime(create.getTimestamp());
            });

        return ResponseEntity.created(URI.create("/api/v1/messages/" + msg.getId())).body(msg);
    }
}
