package com.santelog.rest.controller;

import com.santelog.rest.api.UsersApi;
import com.santelog.rest.model.Role;
import com.santelog.rest.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController implements UsersApi {

    @Override
    public ResponseEntity<User> getUserById(String id) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }

    @Override
    public ResponseEntity<List<User>> getUsersByRole(Role role) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }
}
