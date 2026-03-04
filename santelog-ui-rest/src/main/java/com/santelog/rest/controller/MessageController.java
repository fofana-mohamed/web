package com.santelog.rest.controller;

import com.santelog.rest.api.MessagesApi;
import com.santelog.rest.model.GetUnreadCount200Response;
import com.santelog.rest.model.Message;
import com.santelog.rest.model.MessageCreate;
import com.santelog.rest.model.MessageThread;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
public class MessageController implements MessagesApi {

    @Override
    public ResponseEntity<List<Message>> getMessagesByThread(String threadId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<List<MessageThread>> getThreadsForUser(String userId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<GetUnreadCount200Response> getUnreadCount(String userId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(new GetUnreadCount200Response().count(0));
    }

    @Override
    public ResponseEntity<Message> sendMessage(MessageCreate messageCreate) {
        // TODO: wire to service layer
        return ResponseEntity.created(URI.create("/api/v1/messages/new")).build();
    }
}
